import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page's title; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Mobile Secure Storage",
  description:
    "Zero-storage GDPR solution: let users manage personal data on their own devices, transferred with encryption.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
