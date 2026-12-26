import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Request a demo, ask about platform access, or get support from the Medreview24 team.",
  alternates: { canonical: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
