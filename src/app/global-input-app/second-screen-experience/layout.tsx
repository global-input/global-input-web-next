import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page's title; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Phone Keyboard and Second Screen for TV Apps",
  description:
    "Give viewers a phone keyboard for your TV app. Try QR pairing and playback controls, then learn how to define a second-screen interface in JSON.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
