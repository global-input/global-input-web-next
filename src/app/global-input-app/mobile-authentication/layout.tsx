import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page's title; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Mobile Authentication",
  description:
    "Zero-change authentication for existing systems: add mobile authentication with a few lines of code, and support mobile and traditional sign-in in parallel.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
