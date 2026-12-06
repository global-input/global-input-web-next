import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its title is set here; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Get It Free",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
