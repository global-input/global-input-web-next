import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its title is set here; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Content Transfer Example",
  description:
    "A 'Hello World' example of the global-input-react library: scan the QR code with the Global Input App to send content between your phone and this page.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
