import type { Metadata } from "next";
import type { ReactNode } from "react";

// The page is a client component, so its title is set here; the root layout adds " | Global Input App".
export const metadata: Metadata = {
  title: "Transfer Form Data Example",
  description:
    "Example: transfer form data such as usernames, passwords and notes between the Global Input App on your phone and this page, end-to-end encrypted.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
