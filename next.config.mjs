/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Export each page as <page>/index.html, so /global-input-app/<page> works when opened directly:
  // the S3 website endpoint redirects it to /global-input-app/<page>/ and serves its index.html.
  // Without this the export writes <page>.html, and the URL without .html gives 404.
  trailingSlash: true,
  compiler: {
    styledComponents: true,
  },
  images: {
    unoptimized: true
  },
  env: {
    BUILD_ID: process.env.BUILD_ID || 'default-build-id',
  },  
}

export default nextConfig;