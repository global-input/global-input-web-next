import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page's title; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Mobile Input & Control",
  description:
    "Universal mobile control integration: enable mobile control with simple JSON-based UI definitions and end-to-end encrypted communication.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
