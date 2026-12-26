import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Medical Review Solution for Utilization Management",
  description:
    "How Medreview24 helps hospital and insurance utilization management teams work through clinical documentation faster and more consistently.",
  alternates: { canonical: "/solution" },
};

const changes = [
  {
    before: "Reading the whole chart to find the few facts that matter",
    after: "Starting from a structured summary, then checking it against the chart",
  },
  {
    before: "Each reviewer recording findings in a different way",
    after: "The same output structure for every inpatient, SNF, and LTAC review",
  },
  {
    before: "Discovering documentation gaps after the payor calls",
    after: "Seeing missing or unmet items while there is still time to act",
  },
];

const steps = [
  { title: "Add the documentation", body: "Paste in the admission note, progress notes, vitals, and labs." },
  { title: "Choose the review type", body: "Select inpatient, SNF, or LTAC to set which details the review covers." },
  { title: "Read the output", body: "Get the summary, the findings for and against, and a checklist for this case." },
  { title: "Confirm and decide", body: "Your reviewer verifies the output against licensed criteria and makes the call." },
];

export default function SolutionPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-blue-900 to-slate-900 py-20 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight max-w-3xl text-balance">
            Spend less time searching charts and more time reviewing
          </h1>
          <p className="max-w-2xl text-lg text-blue-100 leading-relaxed mb-8">
            Medreview24 gives hospital and insurance teams one consistent way to turn clinical documentation into a
            clear basis for a utilization decision.
          </p>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-800 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
          >
            Find Your Plan <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-10">What changes for your team</h2>
          <div className="hidden md:grid grid-cols-2 gap-10 pb-3 text-sm font-semibold">
            <p className="text-slate-500">Manual review</p>
            <p className="text-blue-700">With Medreview24</p>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {changes.map((c) => (
              <div key={c.before} className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-10 py-6">
                <p className="text-slate-500">
                  <span className="md:hidden block text-xs font-semibold mb-1">Manual review</span>
                  {c.before}
                </p>
                <p className="text-slate-800 font-medium">
                  <span className="md:hidden block text-xs font-semibold text-blue-700 mb-1">With Medreview24</span>
                  {c.after}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-10">How a review works</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="flex w-9 h-9 items-center justify-center rounded-full bg-blue-700 text-white text-sm font-bold mb-4">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-slate-800 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/for-hospital" className="rounded-xl border border-slate-200 p-8 hover:border-blue-400 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 mb-2">For hospitals</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Support for case management and utilization review teams documenting medical necessity.
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              See the hospital workflow <ArrowRight size={14} />
            </span>
          </Link>
          <Link href="/insurance-companies" className="rounded-xl border border-slate-200 p-8 hover:border-blue-400 transition-colors">
            <h2 className="text-xl font-bold text-slate-800 mb-2">For insurance companies</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Consistent clinical summaries for payer teams reviewing authorization requests.
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              See the insurer workflow <ArrowRight size={14} />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
