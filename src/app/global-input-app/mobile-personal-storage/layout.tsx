import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page's title; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Mobile Secure Storage",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
