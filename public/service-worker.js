const BUILD_ID = '{{BUILD_ID}}';
const CACHE_NAME = self.__WB_MANIFEST ? 
  `app-cache-${self.__WB_MANIFEST[0].url.split('/')[3]}-${BUILD_ID}` : 
  `app-cache-v1-${BUILD_ID}`;



// A new version takes over as soon as it is installed: pages come from the network first, so
// there is nothing to wait for, and waiting left visitors on old cached pages (and old code).
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // cache: 'reload' so the copies kept for offline use come from the server, not the browser's HTTP cache.
      return cache.addAll([
        '/',
        '/manifest.json',
        '/favicon.ico',
        // Lowercase, as the files in public/: S3 URLs are case-sensitive, and one missing
        // file here makes the whole install fail.
        '/globalinput-512.png',
        '/globalinput-256.png',
        '/globalinput-144.png',
        '/globalinput-96.png',
        '/globalinput-48.png',
        '/globalinput-32.png',
        '/globalinput-16.png',
        '/offline.html'
      ].map((url) => new Request(url, { cache: 'reload' })));
    })
  );
});

// Removes the caches of earlier versions and takes control of open pages. Open pages are not
// reloaded (someone may be in the middle of using one); their next navigation gets the new version.
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const cacheName of await caches.keys()) {
      if (cacheName !== CACHE_NAME) {
        await caches.delete(cacheName);
      }
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', async (event) => {  
  if (event.data.type === 'START_UPDATE') {
    console.log("START_UPDATE is received by the service worker");
    caches.keys().then(async (cacheNames) => {
      for (const cacheName of cacheNames) {
        await caches.delete(cacheName);
      }
    })        
    console.log("Caches are deleted");
    const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
    console.log("looping through clients: ", clients);
    clients.forEach(client => {
      console.log("Sending CACHE_DELETED to the application...");
      client.postMessage({ type: 'CACHE_DELETED' });
    });
  }
  if (event.data.type === 'SKIP_WAITING') {
    console.log("SKIP_WAITING is received by the service worker");
    await self.skipWaiting();
    const clients = await self.clients.matchAll();
    clients.forEach(client => {
      console.log("Sending VERSION_ACTIVATED to the application...");
      client.postMessage({ type: 'VERSION_ACTIVATED' });
    });
  }
});

const isNextJsStaticFile = (url) => {
  return url.includes('/_next/static/') || 
         url.includes('/_next/data/') ||
         url.includes('/_next/image');
};

const isImage = (url) => /\.(png|jpe?g|gif|svg|ico|webp)$/i.test(new URL(url).pathname);

const storeCopy = async (request, response) => {
  if (response.ok) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  }
  return response;
};

// For files whose content never changes under the same URL (hashed _next/static files, images).
const cacheFirst = async (request) => {
  const cachedResponse = await caches.match(request);
  if (cachedResponse) return cachedResponse;
  return storeCopy(request, await fetch(request));
};

// For pages, page data (.txt) and everything else: the network first, so a new deploy is seen
// straight away; the stored copy (or offline.html for a page) only when the network fails.
const networkFirst = async (request) => {
  // cache: 'no-cache' makes the browser check with the server (a 304 when nothing changed), so an old
  // copy in its HTTP cache is never used. A page request (mode 'navigate') cannot be copied with new
  // options, so it is rebuilt from its URL; redirect: 'manual' hands a redirect (e.g. /page to /page/)
  // back to the browser to follow, as it would without the service worker.
  const networkRequest = request.mode === 'navigate'
    ? new Request(request.url, { cache: 'no-cache', redirect: 'manual', credentials: 'same-origin' })
    : new Request(request, { cache: 'no-cache' });
  try {
    return await storeCopy(request, await fetch(networkRequest));
  } catch (error) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) return cachedResponse;
    if (request.mode === 'navigate') {
      const offlinePage = await caches.match('/offline.html');
      if (offlinePage) return offlinePage;
    }
    throw error;
  }
};

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || event.request.url.endsWith('service-worker.js')) return;

  const url = new URL(event.request.url);
  // Leave alone: other origins (e.g. the socket.io connection to a node, whose polling URLs are
  // all different) and the Global Input API (request-socket-url picks the node and must not be reused).
  if (url.origin !== self.location.origin || url.pathname.startsWith('/global-input/')) return;

  if (isNextJsStaticFile(event.request.url) || isImage(event.request.url)) {
    event.respondWith(cacheFirst(event.request));
  } else {
    event.respondWith(networkFirst(event.request));
  }
});