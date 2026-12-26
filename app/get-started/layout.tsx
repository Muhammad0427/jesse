import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Started",
  description: "Answer a few questions and get a recommended Medreview24 plan for your hospital or carrier team.",
  alternates: { canonical: "/get-started" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
