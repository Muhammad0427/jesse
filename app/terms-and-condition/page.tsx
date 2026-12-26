import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { terms } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms that apply when you use the Medreview24 website and platform.",
  alternates: { canonical: "/terms-and-condition" },
};

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" sections={terms} />;
}
