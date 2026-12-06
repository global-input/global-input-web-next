import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page's title; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Mobile Content Transfer",
  description:
    "Secure device-to-device transfer: direct encrypted transfers between devices, without user accounts or cloud storage.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
