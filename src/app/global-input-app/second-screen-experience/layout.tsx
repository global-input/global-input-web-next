import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page's title; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Second Screen Experience",
  description:
    "Instant second screen for streaming services: add second screen capabilities with JSON-based UI definitions, and mobile keyboard input for Smart TVs.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
