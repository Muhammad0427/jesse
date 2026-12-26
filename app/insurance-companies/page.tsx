import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CircleAlert,
  CircleCheck,
  CirclePause,
  Clock,
  Database,
  DollarSign,
  Flame,
  Layers,
  Map,
  Maximize,
  Search,
  ShieldCheck,
  Smile,
  Target,
  Timer,
  TrendingDown,
  TriangleAlert,
  Users,
  Zap,
} from "lucide-react";
import FaqSection from "../components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Smart Medical Record Review for Insurance Company Operations" },
  description:
    "Insurance teams can improve efficiency and reduce delays using Medical Record Review for Insurance Company to support faster and more accurate decisions.",
  alternates: { canonical: "/insurance-companies" },
};

const faqs = [
  {
    question: "What is an AI system for faster insurance decision-making?",
    answer:
      "An AI system rapidly analyzes medical and claims data to aid faster and more precise insurance choices. It minimizes manual work since it derives important information from the intricate records in real time.",
  },
  {
    question: "What are the advantages of automating insurance review workflows?",
    answer:
      "Automation enhances speed, precision and uniformity in the process of reviewing insurance. It minimizes administrative work and facilitates quicker claims processing and improved compliance.",
  },
  {
    question: "What does a record management system add to the workflows in insurance?",
    answer:
      "A record management system consolidates and systematizes the insurance information to be accessed and processed with ease. It improves efficiency through simplifying the process of handling documents and minimizing the number of errors made by humans.",
  },
  {
    question: "Does automation hold the possibility of expediting the process of life insurance approval?",
    answer:
      "Yes, automation has been used to speed up the life insurance approvals by speeding up the processing and analysis of the medical records. It assists in decreasing delays and guarantees a more uniform decision-making process.",
  },
  {
    question: "Does AI-based insurance automation make insurers cost-effective?",
    answer:
      "Yes, AI automation can reduce operational costs because it decreases manual work and enhances efficiency. It also reduces errors and enhances loss ratios, which raises the overall ROI.",
  },
];

export default function InsuranceCompaniesPage() {
  return (
    <>
      <section className="relative w-full md:min-h-[90vh] md:py-10 py-20 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#e0e7ff] via-[#f8fafc] to-[#ffffff]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/insurance.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/60 lg:via-white/10 lg:to-transparent z-0" />
        </div>
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="section-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C3D8F5] mb-3 bg-white/50 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-wider text-primary uppercase">
                  {"For Insurance Companies & Payers"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold md:text-5xl lg:text-[4rem] md:font-extrabold text-[#1E293B] mb-6 tracking-tight leading-tight">
                Smarter<span className="text-primary">{" Medical Record Review"}</span>
                <span>{" for Insurance"}</span> <br className="hidden md:block" />
                Company Operations
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-black mb-5 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Modernize insurance operations with intelligent automation that is quick, precise, and
                scalable. AI systems enhance medical record review for insurance company workflows by removing
                manual delays and improving decision consistency.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-black mb-5 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Insurance companies can simplify the claims process, manage complex cases efficiently, and
                provide quicker, more dependable results at all levels of evaluation.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center bg-primary hover:bg-primary/90 text-white shadow-lg shadow-blue-500/20 gap-2"
                >
                  Start Now
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F7F9FC]">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">The Problem</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {"The Major Inefficiencies in "}
              <span className="text-[#E02020]">Insurance Medical Records Reviews</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              Manual insurance processing creates delays, inconsistencies, and operational pressure. As data
              volumes grow, traditional systems can’t keep up, highlighting the need for an AI system for
              faster insurance decision-making to improve speed and accuracy.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <div className="relative bg-white rounded-2xl py-7 px-6 h-full transition-all overflow-hidden border border-[#E5EAF2] hover:shadow-md">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: "#FDE8E8" }}
              >
                <Flame size={18} />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Adjuster Burnout</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                It takes hours of manual viewing of complicated files by insurance teams, which results in
                exhaustion, low output and incongruency in decision-making of large working loads every day.
              </p>
            </div>
            <div className="relative bg-white rounded-2xl py-7 px-6 h-full transition-all overflow-hidden shadow-lg shadow-[#EB24242E] border-t border-r border-l border-[#EB2424] scale-[1.03]">
              <div className="absolute bottom-0 left-0 w-full h-[4px] overflow-hidden rounded-b-2xl">
                <div className="w-full h-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EF4444]" />
              </div>
              <div
                className="w-10 h-10 flex items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: "#E8F0FB" }}
              >
                <Clock size={18} />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Slow Turnaround Times</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                Manual operations slow the process of claims determination, decrease efficiency and adversely
                affect consumer satisfaction and service delivery.
              </p>
            </div>
            <div className="relative bg-white rounded-2xl py-7 px-6 h-full transition-all overflow-hidden border border-[#E5EAF2] hover:shadow-md">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: "#FDE8E8" }}
              >
                <CirclePause size={18} />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Authorization Backlogs</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                The manual reviews in prior authorization workflows result in delays in the approval process
                and sluggish patient care schedules and insurer responsiveness.
              </p>
            </div>
            <div className="relative bg-white rounded-2xl py-7 px-6 h-full transition-all overflow-hidden border border-[#E5EAF2] hover:shadow-md">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: "#E8F0FB" }}
              >
                <Database size={18} />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Data Overload</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                The unstructured medical records are overwhelming to adjusters, as it becomes hard to glean
                pertinent information within a short time and across various documentation types and
                healthcare data sources.
              </p>
            </div>
            <div className="relative bg-white rounded-2xl py-7 px-6 h-full transition-all overflow-hidden border border-[#E5EAF2] hover:shadow-md">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: "#FDE8E8" }}
              >
                <TriangleAlert size={18} />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Inconsistent Reviews</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                Manual interpretation leads to inconsistent decisions, low accuracy, and compliance risks in
                insurance medical reviews and audits of medical records.
              </p>
            </div>
            <div className="relative bg-white rounded-2xl py-7 px-6 h-full transition-all overflow-hidden border border-[#E5EAF2] hover:shadow-md">
              <div
                className="w-10 h-10 flex items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: "#E8F0FB" }}
              >
                <DollarSign size={18} />
              </div>
              <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Rising Operational Costs</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                Manual workflows increase administrative expenses, overload resources, and decrease
                efficiency, which directly affect profitability and cost management.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="mb-8 text-left">
            <p className="text-sm font-bold uppercase text-primary mb-3">The Solution</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              Making Insurance Review Smoother with{" "}
              <span className="text-primary">AI-Powered Technology</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-3xl leading-relaxed">
              The modern insurance processes are fast-paced, precise, and must be scalable. The{" "}
              <Link href="/" className="text-[#3B82F6] hover:underline font-medium">
                systems
              </Link>{" "}
              that are powered by AI transform the process of reviews, their analysis, and their conclusion.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-center mt-12">
            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-red-500 flex items-center justify-center text-white font-bold shadow-md">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Intelligent Data Extraction</h3>
                  <p className="text-[#666666] leading-relaxed text-sm">
                    Uses utilization review automation for insurance and connected{" "}
                    <Link href="/for-hospital" className="text-[#3B82F6] hover:underline font-medium">
                      hospital workflows
                    </Link>{" "}
                    to turn records into actionable insights for better accuracy.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-red-500 flex items-center justify-center text-white font-bold shadow-md">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Automated Review Lifecycle</h3>
                  <p className="text-[#666666] leading-relaxed text-sm">
                    The medical record automation removes redundant steps through{" "}
                    <Link href="/solution" className="text-[#3B82F6] hover:underline font-medium">
                      automation solutions,
                    </Link>{" "}
                    streamlines intake to approval, and speeds up insurance operations.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-red-500 flex items-center justify-center text-white font-bold shadow-md">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Faster Authorization Decisions</h3>
                  <p className="text-[#666666] leading-relaxed text-sm">
                    With AI prior authorization software, insurers assess cases faster and ensure timely
                    approvals with improved efficiency.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-red-500 flex items-center justify-center text-white font-bold shadow-md">
                  4
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1A1A2E] mb-2">Scalable Processing Capabilities</h3>
                  <p className="text-[#666666] leading-relaxed text-sm">
                    We enable automated medical record review software for high-volume processing while
                    maintaining accuracy and compliance.
                  </p>
                </div>
              </div>
            </div>
            <div
              style={{ background: "linear-gradient(139.6deg, #1A6FD4 0%, #E02020 100%)" }}
              className="relative p-[2px] rounded-3xl shadow-2xl"
            >
              <div className="bg-[#F7F9FC] rounded-[22px] p-6 lg:p-8">
                <div className="space-y-5 bg-[#FFFFFF] p-6 rounded-xl border border-slate-100">
                  <h4 className="font-semibold text-[#333333] text-sm mb-4 uppercase tracking-wide">
                    AI Processing Pipeline
                  </h4>
                  <div className="flex items-center gap-4">
                    <span className="text-[12px] font-medium text-[#666666] w-28 uppercase">
                      Doc Ingestion
                    </span>
                    <div className="flex-1 h-2 bg-[#E8EDF5] rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[12px] font-medium text-[#666666] w-28 uppercase">
                      Data Extraction
                    </span>
                    <div className="flex-1 h-2 bg-[#E8EDF5] rounded-full overflow-hidden">
                      <div className="h-full bg-[#E02020] rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[12px] font-medium text-[#666666] w-28 uppercase">
                      Criteria Match
                    </span>
                    <div className="flex-1 h-2 bg-[#E8EDF5] rounded-full overflow-hidden">
                      <div className="h-full bg-[#4991CE] rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[12px] font-medium text-[#666666] w-28 uppercase">
                      Decision Output
                    </span>
                    <div className="flex-1 h-2 bg-[#E8EDF5] rounded-full overflow-hidden">
                      <div className="h-full bg-[#22C55E] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F7F9FC8F]">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Decision Acceleration</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {"From "}
              <span className="text-[#E02020]">Hours</span>
              {" to Minutes: "}
              <span className="text-primary">The Speed of Intelligence</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              See how AI turns hours of manual insurance work into fast, real-time, accurate decision-making.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="p-8 rounded-[20px] border-2 flex flex-col gap-4 bg-primary border-transparent">
              <span className="text-2xl">
                <Search size={24} />
              </span>
              <h3 className="text-xl font-bold leading-tight text-white">File Navigation</h3>
              <p className="text-sm leading-relaxed text-white/90">
                AI delivers instant structured insights, accelerating AI systems for faster insurance
                decision-making significantly
              </p>
            </div>
            <div className="p-8 rounded-[20px] border-2 flex flex-col gap-4 bg-white border-[#4991CE]/30 shadow-lg shadow-blue-100">
              <span className="text-2xl">
                <Layers size={24} className="text-primary" />
              </span>
              <h3 className="text-xl font-bold leading-tight text-slate-800">Document Sorting</h3>
              <p className="text-sm leading-relaxed text-slate-500">
                Manual sorting is a time-consuming process, whereas AI arranges records in real-time,
                enhancing efficiency in the insurance document processing and review process significantly.
              </p>
            </div>
            <div className="p-8 rounded-[20px] border-2 flex flex-col gap-4 bg-[#E02020] border-transparent">
              <span className="text-2xl">
                <Map size={24} />
              </span>
              <h3 className="text-xl font-bold leading-tight text-white">intelligent mapping</h3>
              <p className="text-sm leading-relaxed text-white/90">
                Making extracts manually will cause delays, whereas AI will automatically map important data
                points, thereby improving accuracy and cutting down workload on insurance professionals at all
                times.
              </p>
            </div>
            <div className="p-8 rounded-[20px] border-2 flex flex-col gap-4 bg-white border-slate-100">
              <span className="text-2xl">
                <Zap size={24} color="red" />
              </span>
              <h3 className="text-xl font-bold leading-tight text-slate-800">
                Delays vs Real-Time Decisions
              </h3>
              <p className="text-sm leading-relaxed text-slate-500">
                With AI, real-time analysis is possible, delays are eliminated, and speed is enhanced in
                intricate workflow processes in insurance medical records review.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="col-span-12 md:col-span-6">
              <div className="mb-8 text-left">
                <p className="text-sm font-bold uppercase text-primary mb-3">Cost Control</p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
                  {"Insurance Cost Optimization using "}
                  <span className="text-primary">AI-Powered Efficiency</span>
                </h2>
                <p className="text-[#666666] text-sm md:text-base max-w-3xl leading-relaxed">
                  Enhance insurance cost control with utilization review automation for insurance for faster,
                  smarter, and leaner processes.
                </p>
              </div>
            </div>
            <div className="col-span-12 md:col-span-6 space-y-4">
              <div className="flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-300 bg-white border-[#E8EDF5] hover:border-slate-200 shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#E8F0FB] flex items-center justify-center text-xl">
                  <Users size={24} color="#1A6FD4" />
                </div>
                <div>
                  <h5 className="font-bold text-[#1A1A2E] text-base">Reduced Administrative Work</h5>
                  <p className="text-xs text-[#777777] mt-0.5 leading-relaxed">
                    It will reduce operational overhead and repetition of tasks through automation.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-300 bg-white border-primary shadow-md ring-1 ring-blue-400/20">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#FDE8E8] flex items-center justify-center text-xl">
                  <TrendingDown size={24} color="#E02020" />
                </div>
                <div>
                  <h5 className="font-bold text-[#1A1A2E] text-base">Improved Loss Ratios</h5>
                  <p className="text-xs text-[#777777] mt-0.5 leading-relaxed">
                    Proper reviews improve the decision-making on the claims and minimize the risk of
                    financial leakages.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-300 bg-white border-[#E8EDF5] hover:border-slate-200 shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#E8F0FB] flex items-center justify-center text-xl">
                  <Clock size={24} color="#1A6FD4" />
                </div>
                <div>
                  <h5 className="font-bold text-[#1A1A2E] text-base">Faster Claims Processing</h5>
                  <p className="text-xs text-[#777777] mt-0.5 leading-relaxed">
                    Faster processes save money in terms of the time lost in insurance decision-making.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-300 bg-white border-[#E8EDF5] hover:border-slate-200 shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#FDE8E8] flex items-center justify-center text-xl">
                  <Zap size={24} color="#E02020" />
                </div>
                <div>
                  <h5 className="font-bold text-[#1A1A2E] text-base">Optimized Resource Allocation</h5>
                  <p className="text-xs text-[#777777] mt-0.5 leading-relaxed">
                    AI enables the teams to concentrate on high-value activities.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-300 bg-white border-[#E8EDF5] hover:border-slate-200 shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#E8F0FB] flex items-center justify-center text-xl">
                  <ShieldCheck size={24} color="#1A6FD4" />
                </div>
                <div>
                  <h5 className="font-bold text-[#1A1A2E] text-base">Lower Compliance Risks</h5>
                  <p className="text-xs text-[#777777] mt-0.5 leading-relaxed">
                    Regular reviews minimize fines and exposure to regulations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F7F9FC]">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Major Benefits</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              Major Benefits of <span className="text-primary">Insurance Document Management Software</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              AI-driven systems provide quantifiable benefits in insurance processes. From efficiency to
              compliance, all aspects of life insurance medical records review are enhanced with intelligent
              automation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <div className="bg-white p-8 rounded-2xl border-l-4 border-l-primary transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="text-2xl">
                <Target size={24} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">Improved Decision Accuracy</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                AI will decrease human error using{" "}
                <Link href="/features" className="text-[#3B82F6] hover:underline font-medium">
                  automation features
                </Link>{" "}
                and make the results of the workflow and decision-making processes of complex insurance
                medical records review consistent and accurate.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border-l-4 border-l-[#E02020] transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-xl shadow-blue-100 ring-1 ring-blue-50">
              <div className="text-2xl">
                <Timer size={24} className="text-[#E02020]" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">Faster Processing Speed</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Automation speeds up medical record review for insurance company workflows, enabling quicker
                claims decisions and improving overall service efficiency.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border-l-4 border-l-primary transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="text-2xl">
                <ShieldCheck size={24} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">Regulatory Compliance</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Supports consistent, documented reviews that help insurance teams follow their own compliance
                processes.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border-l-4 border-l-[#E02020] transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="text-2xl">
                <Zap size={24} className="text-[#E02020]" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">
                Enhanced Operational Efficiency
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                With automation, workload is minimized, and teams are able to handle increased volumes without
                affecting the quality or accuracy of the insurance review processes.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border-l-4 border-l-primary transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="text-2xl">
                <Smile size={24} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">Better Customer Experience</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Quick decision-making and correct approvals enhance customer satisfaction and foster trust in
                insurance services and brand reliability in general.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border-l-4 border-l-[#E02020] transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="text-2xl">
                <Maximize size={24} className="text-[#E02020]" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 tracking-tight">Scalable Infrastructure</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                The platform is able to handle increasing workloads and is scalable in the long term to
                accommodate insurance providers dealing with increasing amounts of medical record data.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC] w-full overflow-x-clip">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                <Image
                  src="/images/ai.webp"
                  alt="Clinical Efficiency"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
              </div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1E293B] leading-tight">
                Enterprise-Grade Security on <span className="text-primary">Medical Record Review</span>
                {" for Insurance Companies"}
              </h2>
              <div className="space-y-4 text-gray-600 text-base md:text-lg leading-relaxed">
                <p>
                  Our insurance record management system uses advanced{" "}
                  <Link href="/features" className="text-primary underline font-bold">
                    AI Workflow Automation
                  </Link>{" "}
                  with secure sign-in and role-based access. It can be easily incorporated into the current
                  insurance platforms, allowing the exchange of data safely and scaled performance.
                </p>
                <p>
                  Advanced encryption and access controls allow insurers to handle sensitive records
                  efficiently while complying with regulations in the changing healthcare and insurance
                  landscape.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding overflow-hidden">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Workflow Efficiency</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              Organised Workflow to get <span className="text-primary">Faster Insurance Decision-Making</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              A streamlined approach to transforming insurance medical record reviews into real-time,
              high-precision operations.
            </p>
          </div>
          <div className="mt-20 relative">
            <div className="hidden lg:block absolute top-[28px] left-0 w-full h-[2px] bg-gradient-to-r from-[#4FA0F1] via-[#E02020] to-[#4FA0F1]" />
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-y-12 lg:gap-4">
              <div className="relative flex flex-col items-center text-center px-2">
                <div className="w-12 h-12 rounded-full border-2 bg-white flex items-center justify-center font-bold text-lg mb-6 shadow-sm z-10 transition-transform hover:scale-110 border-primary text-primary">
                  1
                </div>
                <h4 className="font-bold text-[#1A1A2E] text-sm mb-3 px-1">Onboarding</h4>
                <p className="text-[11px] leading-relaxed text-[#777777]">
                  We accompany your team to set up the system with a smooth transition to automated insurance
                  review processes.
                </p>
                <div className="lg:hidden absolute -bottom-7 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-slate-500" />
              </div>
              <div className="relative flex flex-col items-center text-center px-2">
                <div className="w-12 h-12 rounded-full border-2 bg-white flex items-center justify-center font-bold text-lg mb-6 shadow-sm z-10 transition-transform hover:scale-110 border-[#E02020] text-[#E02020]">
                  2
                </div>
                <h4 className="font-bold text-[#1A1A2E] text-sm mb-3 px-1">Data Ingestion</h4>
                <p className="text-[11px] leading-relaxed text-[#777777]">
                  The platform effectively ingests both medical records, structured and unstructured, across
                  various insurance data providers and does so with increased security.
                </p>
                <div className="lg:hidden absolute -bottom-7 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-slate-500" />
              </div>
              <div className="relative flex flex-col items-center text-center px-2">
                <div className="w-12 h-12 rounded-full border-2 bg-white flex items-center justify-center font-bold text-lg mb-6 shadow-sm z-10 transition-transform hover:scale-110 border-primary text-primary">
                  3
                </div>
                <h4 className="font-bold text-[#1A1A2E] text-sm mb-3 px-1">AI Mapping</h4>
                <p className="text-[11px] leading-relaxed text-[#777777]">
                  AI is used to systematize and map major medical data points to enable quicker and more
                  precise analysis of insurance records.
                </p>
                <div className="lg:hidden absolute -bottom-7 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-slate-500" />
              </div>
              <div className="relative flex flex-col items-center text-center px-2">
                <div className="w-12 h-12 rounded-full border-2 bg-white flex items-center justify-center font-bold text-lg mb-6 shadow-sm z-10 transition-transform hover:scale-110 border-[#E02020] text-[#E02020]">
                  4
                </div>
                <h4 className="font-bold text-[#1A1A2E] text-sm mb-3 px-1">Review Automation</h4>
                <p className="text-[11px] leading-relaxed text-[#777777]">
                  Records are processed through automated workflows, enabling faster medical record review for
                  insurance company operations and more reliable decision-making.
                </p>
                <div className="lg:hidden absolute -bottom-7 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-slate-500" />
              </div>
              <div className="relative flex flex-col items-center text-center px-2">
                <div className="w-12 h-12 rounded-full border-2 bg-white flex items-center justify-center font-bold text-lg mb-6 shadow-sm z-10 transition-transform hover:scale-110 border-primary text-primary">
                  5
                </div>
                <h4 className="font-bold text-[#1A1A2E] text-sm mb-3 px-1">Optimization</h4>
                <p className="text-[11px] leading-relaxed text-[#777777]">
                  System learning enhances the performance, accuracy and efficiency across insurance medical
                  review operations with time.
                </p>
                <div className="lg:hidden absolute -bottom-7 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-slate-500" />
              </div>
              <div className="relative flex flex-col items-center text-center px-2">
                <div className="w-12 h-12 rounded-full border-2 bg-white flex items-center justify-center font-bold text-lg mb-6 shadow-sm z-10 transition-transform hover:scale-110 border-[#E02020] text-[#E02020]">
                  6
                </div>
                <h4 className="font-bold text-[#1A1A2E] text-sm mb-3 px-1">Reporting</h4>
                <p className="text-[11px] leading-relaxed text-[#777777]">
                  Advanced analytics offer insights through{" "}
                  <Link href="/" className="text-[#3B82F6] hover:underline font-medium">
                    AI-powered insurance automation
                  </Link>{" "}
                  that assist insurers in monitoring performance and optimizing decision plans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "rgba(26, 26, 46, 1)" }} className="section-padding">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Comparison</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              <span className="text-white">Comparative Analysis:</span>{" "}
              <span className="text-primary">Manual vs Automated</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              Compare manual insurance review with AI automation for faster, more accurate, and efficient
              decision-making.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div
              style={{ background: "rgba(255, 255, 255, 0.03)" }}
              className="border border-red-900/30 md:p-8 p-6 rounded-3xl relative overflow-hidden group transition-all duration-300 hover:border-red-500/30"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <CircleAlert size={80} className="text-red-500" />
              </div>
              <h3 className="text-xl font-bold flex items-center gap-3 mb-8 text-[#E02020]">
                <CircleAlert size={24} />
                Manual Insurance Review
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  <p className="text-base text-gray-400 font-medium">Record navigation is time-consuming.</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  <p className="text-base text-gray-400 font-medium">Extensive reliance on human labor.</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  <p className="text-base text-gray-400 font-medium">Inconsistent decision-making</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  <p className="text-base text-gray-400 font-medium">Slow authorization processes</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                  <p className="text-base text-gray-400 font-medium">Increased operational costs</p>
                </div>
              </div>
            </div>
            <div
              style={{
                background:
                  "linear-gradient(139.6deg, rgba(26, 111, 212, 0.1) 0%, rgba(26, 111, 212, 0.05) 100%)",
              }}
              className="border border-blue-900/30 md:p-8 p-6 rounded-3xl relative overflow-hidden group transition-all duration-300 hover:border-blue-500/30"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <CircleCheck size={80} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold flex items-center gap-3 mb-8 text-primary">
                <CircleCheck size={24} />
                MedReview24UR AI Review
              </h3>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 shadow-[0_0_8px_rgba(26,111,212,0.8)]" />
                  <p className="text-base text-white font-medium">Real-time data mining and retrieval.</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 shadow-[0_0_8px_rgba(26,111,212,0.8)]" />
                  <p className="text-base text-white font-medium">Minimized manual workload.</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 shadow-[0_0_8px_rgba(26,111,212,0.8)]" />
                  <p className="text-base text-white font-medium">
                    Distribution of consistent and correct decisions.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 shadow-[0_0_8px_rgba(26,111,212,0.8)]" />
                  <p className="text-base text-white font-medium">Quickened previous authorization.</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 shadow-[0_0_8px_rgba(26,111,212,0.8)]" />
                  <p className="text-base text-white font-medium">Efficient cost and efficiency.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full section-padding overflow-hidden bg-gradient-to-r from-[#0066CC] via-[#4F46E5] to-[#E11D48]">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Drive Faster Insurance Reviews using Automated Medical Record Review Software
          </h2>
          <p className="text-[#FFFFFF] text-base font-normal max-w-4xl mx-auto leading-relaxed mb-10 opacity-80">
            Modernize your workflows with smart automation to be fast, accurate, and consistent in the making
            of decisions. Enable your teams to deal with complex cases with confidence using the best tools
            for insurance adjusters to review medical records and scale insurance operations with greater
            efficiency and control.
          </p>
          <p className="text-[#FFFFFF] text-base font-normal max-w-4xl mx-auto leading-relaxed mb-10 opacity-80" />
          <div className="flex items-center justify-center gap-4">
            <Link href="/contact">
              <span className="w-full sm:w-auto text-white px-10 py-3 rounded-lg font-medium text-sm transition-all border border-[#FFFFFF99] flex items-center justify-center">
                Contact Us
              </span>
            </Link>
          </div>
        </div>
        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
      </section>

      <FaqSection items={faqs} />
    </>
  );
}
