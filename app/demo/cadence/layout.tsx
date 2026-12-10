import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cadence",
  description: "A fictional async standup app. It wears whichever world you pick in the header.",
};

export default function CadenceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
