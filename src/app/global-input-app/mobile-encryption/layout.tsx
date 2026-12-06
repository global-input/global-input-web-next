import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its title is set here; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Mobile Encryption Example",
  description:
    "Example: encrypt and decrypt content with the Global Input App on your phone, and create encrypted QR codes.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
