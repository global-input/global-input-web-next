import Link from "next/link";
import { config } from "@/lib/web-config";
import { PageHeader } from "@/components/page-header";
import { PageFooter } from "@/components/page-footer";
import MobileConnect from "./components/MobileConnect";
import { Container, SecondScreenGraph } from "./components/StyledComponents";

const demoSteps = [
  "Open the video demo on a TV or computer and choose Connect.",
  "Open Global Input App on your phone and scan the QR code shown in the demo.",
  "Use the controls on your phone to play or pause the video on the other screen.",
];

export default function SecondScreenExperience() {
  return (
    <Container>
      <PageHeader selected={config.paths.secondScreen.path} />
      <main className="mx-auto w-full max-w-[1100px] flex-1 px-5 pb-16 pt-12 sm:px-8">
        <section className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-800">
              Global Input for streaming apps
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Give your TV app a phone keyboard
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">
              Let viewers scan a QR code and use their phone to type into your
              TV app. Searching for a show is easier when viewers can use a
              keyboard they already know.
            </p>
            <a
              href="#try-the-demo"
              className="mt-6 inline-block rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              See how it works
            </a>
          </div>
          <div className="flex justify-center rounded-2xl bg-white/80 p-5">
            <SecondScreenGraph />
          </div>
        </section>

        <section
          id="try-the-demo"
          aria-labelledby="demo-title"
          className="mt-12 scroll-mt-24 rounded-2xl bg-white p-6 text-slate-900 shadow-sm sm:p-8"
        >
          <h2 id="demo-title" className="text-2xl font-bold">
            Try it with two screens
          </h2>
          <p className="mt-2 text-slate-700">
            The video demo uses play and pause controls to show what pairing
            a phone with another screen feels like.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-6 text-slate-700">
            {demoSteps.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={config.paths.examples.mediaPlayer.path}
              className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              Open the video demo
            </Link>
            <Link
              href={config.paths.getAppScreen.path}
              className="font-semibold text-blue-800 underline underline-offset-4"
            >
              Get Global Input App
            </Link>
          </div>
        </section>

        <section aria-labelledby="integration-title" className="mt-12 text-slate-900">
          <h2 id="integration-title" className="text-2xl font-bold">
            Add a second screen to your existing app
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">
            Define the phone interface in JSON, with fields and controls for
            your TV experience. Viewers use the Global Input App, so you
            don’t need to build a separate mobile app for each service.
          </p>
          <Link
            href={config.paths.mobileControl.path}
            className="mt-4 inline-block font-semibold text-blue-800 underline underline-offset-4"
          >
            Explore mobile input and control
          </Link>
          <div className="mt-7">
            <MobileConnect />
          </div>
        </section>
      </main>
      <PageFooter />
    </Container>
  );
}
