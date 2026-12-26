"use client";
import Link from "next/link";
import { useState } from "react";
import { Briefcase, CircleCheck, Heart } from "lucide-react";

const linkClass = "text-[#3B82F6] hover:underline font-medium";

const tabs = [
  {
    label: "Hospitals & Health Systems",
    Icon: Heart,
    heading: "Medical",
    intro: (
      <>
        <p>
          Doctors deal with paperwork and disjointed systems. Our medical record review tool makes the work of
          medical records easier and the decision-making process more accurate.
        </p>
        <p>
          Through our solution{" "}
          <Link href="/for-hospital" className={linkClass}>
            for hospitals
          </Link>
          , healthcare organizations benefit from quicker evaluations, reduced manual labour, and enhanced
          compliance.
        </p>
      </>
    ),
    points: ["Facilitates smarter decision-making that has quicker clinical review and evaluation."],
  },
  {
    label: "Insurance Reviewers",
    Icon: Briefcase,
    heading: "Insurance Companies",
    intro: (
      <>
        <p>
          Claim validation and proper utilization tracking are needed by{" "}
          <Link href="/insurance-companies" className={linkClass}>
            insurance companies.
          </Link>{" "}
          Our system increases the consistency of reviews through our advanced AI-powered tools to be used in
          scalability and compliance.
        </p>
        <p>
          It helps make the claim approvals faster, contains fewer errors, and has better cost control using
          utilization review software systems.
        </p>
      </>
    ),
    points: [
      "Powers speedy claims assessment to insurers and provides precise and prompt assessments.",
      "Optimizes claims through an effective utilization tracking and verification system.",
      "Enhances efficiency through automated decision and review processes.",
      "Automates processes and has compliance management through medical utilization review software.",
    ],
  },
];

export default function AudienceTabs() {
  const [active, setActive] = useState(1);
  const tab = tabs[active];

  return (
    <>
      <div
        role="tablist"
        aria-label="Who uses the platform"
        className="flex flex-wrap justify-center gap-3 mb-10"
      >
        {tabs.map(({ label, Icon }, i) => (
          <button
            key={label}
            role="tab"
            id={`audience-tab-${i}`}
            aria-selected={i === active}
            aria-controls="audience-panel"
            onClick={() => setActive(i)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 border ${
              i === active
                ? "bg-[#3B82F6] text-white border-[#3B82F6] shadow-md shadow-blue-500/20"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="audience-panel"
        aria-labelledby={`audience-tab-${active}`}
        className="max-w-5xl mx-auto bg-white rounded-2xl md:py-12 md:p-10 p-4 border border-gray-100 shadow-sm"
      >
        <h3 className="text-xl md:text-2xl font-bold text-[#1E293B] mb-3">{tab.heading}</h3>
        <div className="text-gray-500 text-sm md:text-base leading-relaxed mb-6 space-y-6">{tab.intro}</div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {tab.points.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CircleCheck size={16} className="text-[#E13B53] flex-shrink-0 mt-0.5" />
              <span className="text-sm text-black font-medium">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
