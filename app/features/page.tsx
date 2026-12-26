import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Download, EyeOff, FileText, ListChecks, Scale, UserSearch } from "lucide-react";

export const metadata: Metadata = {
  title: "Features — AI Medical Record Summaries for UM Review",
  description:
    "Turn clinical notes into a structured summary, criteria-relevant findings, and a reviewer checklist for inpatient, SNF, and LTAC reviews.",
  alternates: { canonical: "/features" },
};

const features = [
  {
    icon: FileText,
    title: "Clinical summaries",
    body: "Get a short, objective summary of the documentation, so reviewers start with the clinical picture.",
  },
  {
    icon: Scale,
    title: "Findings on both sides",
    body: "See what supports the requested level of care and what is missing or not met. Each finding is paired with the fact behind it.",
  },
  {
    icon: UserSearch,
    title: "Key details extracted",
    body: "Patient identifiers, admitting diagnosis, attending provider, and dates of service are pulled into one place.",
  },
  {
    icon: ListChecks,
    title: "Reviewer checklist",
    body: "Every review includes a case-specific checklist to confirm against your own licensed criteria.",
  },
  {
    icon: EyeOff,
    title: "Patient details masked",
    body: "Patient identifiers are blurred on screen by default, which helps in shared work areas.",
  },
  {
    icon: Download,
    title: "Downloadable output",
    body: "Save the finished review as a text file for your own records and workflow.",
  },
];

const reviewTypes = [
  {
    name: "Inpatient",
    fields: ["Day-one reasoning", "Day-two reasoning", "Admitting diagnosis", "Criteria framework"],
  },
  {
    name: "Skilled nursing (SNF)",
    fields: ["Functional status at discharge", "Skilled need identified", "Prior level of function", "Rehab potential"],
  },
  {
    name: "Long-term acute care (LTAC)",
    fields: ["Intensity of service", "Expected length of stay", "Medical complexity", "Ventilator dependency"],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-slate-800 py-20 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight text-balance">
            From clinical notes to a review-ready summary
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed mb-8">
            Medreview24 reads the documentation you provide and organizes it around the questions a utilization
            reviewer has to answer.
          </p>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors"
          >
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12">What every review gives you</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {features.map((f) => (
              <div key={f.title}>
                <f.icon className="text-blue-600 mb-4" size={26} />
                <h3 className="font-semibold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Built for three levels of care</h2>
          <p className="text-slate-600 max-w-2xl mb-10">
            Choose the review type, and the output covers the details that matter for that setting.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviewTypes.map((type) => (
              <div key={type.name} className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-semibold text-slate-800 mb-4">{type.name}</h3>
                <ul className="space-y-2.5">
                  {type.fields.map((field) => (
                    <li key={field} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className="text-blue-600 mt-0.5 flex-shrink-0" size={15} />
                      {field}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Your reviewers make the decision</h2>
          <p className="text-slate-600 leading-relaxed mb-8">
            AI output can be wrong or incomplete. A licensed clinical reviewer must check every result against the
            record and the applicable criteria.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg transition-colors"
          >
            Request a Demo <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
