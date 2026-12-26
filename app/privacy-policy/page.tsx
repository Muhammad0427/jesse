import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";
import { privacyPolicy } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Medreview24 collects, uses, stores, and protects personal information.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" sections={privacyPolicy} />;
}
