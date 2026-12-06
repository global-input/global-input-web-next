import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its title is set here; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Media Player Control Example",
  description:
    "Example: control video playback on this page from your phone with the Global Input App.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
