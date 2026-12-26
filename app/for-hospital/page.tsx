import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Brain,
  ChartColumn,
  Check,
  Cpu,
  Database,
  DollarSign,
  FileText,
  Flame,
  Maximize,
  Share2,
  ShieldCheck,
  Target,
  Timer,
  TriangleAlert,
  Unlink,
  Zap,
} from "lucide-react";
import FaqSection from "../components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Hospital Patient Management Software for Automated Operations" },
  description:
    "Automation helps healthcare teams reduce delays, improve accuracy, and streamline operations with hospital patient management software across departments.",
  alternates: { canonical: "/for-hospital" },
};

const faqs = [
  {
    question: "What is the hospital patient management software and how does it work?",
    answer:
      "It is a computerized system that is used to handle patient records, clinical records, admissions, and hospital processes on a single platform. It operates by centralizing information and automating tasks such as documentation, utilization management and reporting.",
  },
  {
    question: "What are the benefits of hospital management software to clinical efficiency?",
    answer:
      "It minimizes paper-based manual work, improves communication, and accelerates the process of clinical decision-making across departments. Hospitals are able to automate workflows and concentrate more on patient care and less on administration.",
  },
  {
    question: "What is the duration of implementing a system for managing hospital patients?",
    answer:
      "The time for implementation depends on the size and integration requirements of the hospital and normally takes a few weeks to a few months. The correct data migration and system setup are major variable that influences timelines.",
  },
  {
    question: "What is the accuracy of AI diagnostic instruments in clinical decision-making?",
    answer:
      "When trained on good clinical data and applied as a decision-support system, AI diagnostic tools are very accurate. They do not replace medical judgement but help clinicians to minimize errors and enhance consistency.",
  },
  {
    question: "How much ROI can hospitals get out of AI-based management software?",
    answer:
      "The typical ROI in hospitals includes decreased administrative expenses, quicker processes, and better patient outcomes. With time, automation also enhances efficiency and minimizes operational bottlenecks.",
  },
];

export default function ForHospitalPage() {
  return (
    <>
      <section className="relative w-full md:min-h-[90vh] md:py-10 py-20 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#e0e7ff] via-[#f8fafc] to-[#ffffff]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hospital.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/60 lg:via-white/30 lg:to-transparent z-0" />
        </div>
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="section-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C3D8F5] mb-3 bg-white/50 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-wider text-primary uppercase">
                  {"FOR HOSPITALS & UR TEAMS"}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold md:text-5xl lg:text-[4rem] md:font-extrabold text-[#1E293B] mb-3 tracking-tight leading-tight">
                {"Hospital Patient Management "}
                <br className="hidden md:block" />
                <span className="text-primary">Software for Smarter</span> <br className="hidden md:block" />
                Utilization Management
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-black mb-5 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                We provide quantifiable clinical ROI through automating utilization management and speeding up
                documentation accuracy, enabling hospitals with one of the most efficient AI-based tools in
                the hospital. This is done by using Ultramodern Hospital patient management software that
                saves money, eradicates delays and enhances patient outcomes at scale.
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

      <section className="bg-[#F7F9FC] section-padding overflow-x-clip">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Challenges</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {"Why Hospital Teams Struggle With "}
              <span className="text-primary">Documentation and Speed</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              Hospitals face the ever-present challenge of managing clinical documentation, utilization
              reviews, and patient throughput. Manual reviews and fragmented systems cause stress, delays and
              drop-offs in care quality across hospital units.
            </p>
          </div>
          <div className="flex flex-wrap justify-center -m-4">
            <div className="p-4 w-full md:w-1/2 lg:w-1/3">
              <div className="relative bg-white p-8 rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl shadow-[#4991CE1A] border border-[#E8EDF5] h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#E8F0FB] rounded-xl mb-6">
                  <FileText size={24} className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 leading-tight">
                  Manual Review Bottlenecks
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed font-normal">
                  Reviewing patient records is a time-consuming task that involves manual review by clinical
                  teams, and it delays utilization management processes and strains the already overburdened
                  workload.
                </p>
              </div>
            </div>
            <div className="p-4 w-full md:w-1/2 lg:w-1/3">
              <div className="relative bg-white p-8 rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl shadow-[#4991CE1A] border border-[#E8EDF5] h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FDE8E8] rounded-xl mb-6">
                  <Flame size={24} className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 leading-tight">
                  Clinical Staff Burnout
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed font-normal">
                  Monotonous record-keeping and clerical duties are some of the causes of fatigue in
                  healthcare professionals and decrease their efficiency and the overall delivery of care.
                </p>
              </div>
            </div>
            <div className="p-4 w-full md:w-1/2 lg:w-1/3">
              <div className="relative bg-white p-8 rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl shadow-[#4991CE1A] border border-[#E8EDF5] h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FDE8E8] rounded-xl mb-6">
                  <Unlink size={24} className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 leading-tight">
                  Fragmented Data Systems
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed font-normal">
                  {
                    "Data may be disseminated in different disconnected systems and when departments need full and up-to-date patient insights, it may be challenging to get the information. "
                  }
                </p>
              </div>
            </div>
            <div className="p-4 w-full md:w-1/2 lg:w-1/3">
              <div className="relative bg-white p-8 rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl shadow-[#4991CE1A] border border-[#E8EDF5] h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FDE8E8] rounded-xl mb-6">
                  <Timer size={24} className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 leading-tight">
                  Delayed Patient Decisions
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed font-normal">
                  {
                    "Delays in clinical information processing may lead to delays in the major decisions involving admissions, treatment approvals, and patient discharge processes. "
                  }
                </p>
              </div>
            </div>
            <div className="p-4 w-full md:w-1/2 lg:w-1/3">
              <div className="relative bg-white p-8 rounded-2xl overflow-hidden transition-all duration-300 shadow-2xl shadow-[#4991CE1A] border border-[#E8EDF5] h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#E8F0FB] rounded-xl mb-6">
                  <TriangleAlert size={24} className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 leading-tight">
                  Compliance and Accuracy Risk
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed font-normal">
                  Paper-based documentation systems enhance the chances of inconsistencies in documentation,
                  and this poses a difficulty in ensuring accuracy and compliance with regulations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">The Solution</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              The role of AI in Improving{" "}
              <span className="text-primary">Clinical Operations in Hospitals</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              <Link href="/" className="text-[#3B82F6] hover:underline font-medium">
                MedReview24UR
              </Link>{" "}
              offers a new hospital documentation automation tool for 21st-century utilization management and
              clinical documentation processes. This tool leverages AI accuracy with compliance-driven
              automation to improve efficiency, accuracy and speed in hospital systems.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 shadow-xl shadow-[#4991CE1A] border border-[#1A6FD4]">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-blue-50 rounded-lg">
                  <Activity size={24} className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    Real-Time Documentation Review
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Automates clinical documentation review in real-time with AI for clinical management of
                patients in hospital patient management software across hospital departments.
              </p>
            </div>
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 border border-[#E8EDF5] shadow-sm hover:shadow-lg">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-yellow-50 rounded-lg">
                  <Zap size={24} className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    Automated Utilization Management
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Streamlines utilization management and provides quicker inpatient criteria verification
                through{" "}
                <Link href="/solution" className="text-[#3B82F6] hover:underline font-medium">
                  advanced clinical automation solutions
                </Link>{" "}
                and fewer delays in the hospital patient management system process workflow.
              </p>
            </div>
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 border border-[#E8EDF5] shadow-sm hover:shadow-lg">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-purple-50 rounded-lg">
                  <Brain size={24} className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    AI-Powered Clinical Insights
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Uses AI diagnostic tools for hospitals to deliver insights, allowing for quicker and
                better-informed clinical decision-making.
              </p>
            </div>
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 border border-[#E8EDF5] shadow-sm hover:shadow-lg">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-green-50 rounded-lg">
                  <Database size={24} className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    Smart Data Structuring
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Structures raw data and offers insights and efficient workflows for the best AI-powered tools
                for hospital systems.
              </p>
            </div>
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 border border-[#E8EDF5] shadow-sm hover:shadow-lg">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-indigo-50 rounded-lg">
                  <Share2 size={24} className="w-5 h-5 text-indigo-500" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    Seamless System Integration
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Works with existing hospital and patient management platforms to provide integrated workflows,
                supported by{" "}
                <Link href="/features" className="text-[#3B82F6] hover:underline font-medium">
                  AI workflow features,
                </Link>{" "}
                breaking down departmental silos and improving data flow.
              </p>
            </div>
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 border border-[#E8EDF5] shadow-sm hover:shadow-lg">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-emerald-50 rounded-lg">
                  <ShieldCheck size={24} className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    Compliance-Driven Automation
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Validates compliance with smart workflows, helping{" "}
                <Link href="/insurance-companies" className="text-[#3B82F6] hover:underline font-medium">
                  insurance utilization review teams
                </Link>{" "}
                to always remain compliant and audit-ready.
              </p>
            </div>
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 border border-[#E8EDF5] shadow-sm hover:shadow-lg">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-pink-50 rounded-lg">
                  <Maximize size={24} className="w-5 h-5 text-pink-500" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    Scalable Infrastructure
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Enables scalability with an adaptable design to improve efficiency for large-scale hospital
                management software while maintaining speed and efficiency.
              </p>
            </div>
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 border border-[#E8EDF5] shadow-sm hover:shadow-lg">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-orange-50 rounded-lg">
                  <Target size={24} className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    Patient Review Optimization
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Enhances patient review processes for clinics, ensuring greater precision and efficiency with
                minimal manual effort in clinical documentation processes.
              </p>
            </div>
            <div className="relative bg-white px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300 border border-[#E8EDF5] shadow-sm hover:shadow-lg">
              <div className="flex gap-4 items-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-red-50 rounded-lg">
                  <Cpu size={24} className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  {" "}
                  <h3 className="text-[16px] font-bold text-[#1A1A2E] leading-tight">
                    Advanced AI Capabilities
                  </h3>
                </div>
              </div>
              <p className="text-[#666666] text-xs leading-relaxed font-normal">
                Combines automation, data analytics, and intelligent processing to improve hospital workflows
                and support faster, more accurate clinical operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] section-padding">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Hospital Workflow Transformation</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {"Manual Chaos to "}
              <span className="text-primary">AI-driven Hospital Workflows</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 md:gap-16 gap-5 items-stretch relative">
            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-red-500 flex items-center justify-center shadow-lg">
                <ArrowRight size={24} className="text-white w-5 h-5" />
              </div>
            </div>
            <div className="bg-white border-2 border-red-50 rounded-3xl p-8 relative group transition-all duration-300 hover:border-red-100 hover:shadow-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <TriangleAlert size={14} />
                Traditional Manual Process
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover/item:bg-red-100 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">
                    Manual review of clinical documentation among departments for several hours
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover/item:bg-red-100 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">
                    Strong reliance on staff for UM decisions
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover/item:bg-red-100 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">
                    Heightened risk of errors in validating inpatient criteria
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover/item:bg-red-100 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">
                    Slowdowns in admission, treatment and discharge processes
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover/item:bg-red-100 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">
                    Inability to scale with increasing patient data
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 group-hover/item:bg-red-100 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  </div>
                  <span className="text-gray-600 text-sm leading-relaxed">
                    Scattered systems decrease workflow efficiency and coordination
                  </span>
                </li>
              </ul>
            </div>
            <div className="bg-[#F0F9FF] border-2 border-[#E0F2FE] rounded-3xl p-8 relative group transition-all duration-300 hover:border-blue-200 hover:shadow-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E0F2FE] text-[#1A6FD4] rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <Check size={14} />
                MedReview24UR AI-Driven Workflow
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#1A6FD4] flex items-center justify-center flex-shrink-0 transition-colors">
                    <Check size={24} className="text-white w-3 h-3" />
                  </div>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    Automates documentation in seconds via AI
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#1A6FD4] flex items-center justify-center flex-shrink-0 transition-colors">
                    <Check size={24} className="text-white w-3 h-3" />
                  </div>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    Reduces manual effort with smart utilization management
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#1A6FD4] flex items-center justify-center flex-shrink-0 transition-colors">
                    <Check size={24} className="text-white w-3 h-3" />
                  </div>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    Provides reliable validation of criteria for inpatients
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#1A6FD4] flex items-center justify-center flex-shrink-0 transition-colors">
                    <Check size={24} className="text-white w-3 h-3" />
                  </div>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    Speeds up admissions and decision-making times
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#1A6FD4] flex items-center justify-center flex-shrink-0 transition-colors">
                    <Check size={24} className="text-white w-3 h-3" />
                  </div>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    Efficiently replaces inefficiencies found in legacy management software for hospitals
                    while expanding across departments and hospitals
                  </span>
                </li>
                <li className="flex items-start gap-3 group/item">
                  <div className="mt-1 w-5 h-5 rounded-full bg-[#1A6FD4] flex items-center justify-center flex-shrink-0 transition-colors">
                    <Check size={24} className="text-white w-3 h-3" />
                  </div>
                  <span className="text-gray-700 text-sm leading-relaxed">
                    Works with hospital systems for a seamless workflow
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white section-padding">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Key Benefits</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              Key Benefits of AI-based <span className="text-primary">Hospital Management Systems</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-300 border border-primary shadow-xl shadow-blue-50/50 scale-[1.02] z-10">
              <div className="mb-6">
                <Zap size={24} className="text-yellow-500 w-8 h-8" />
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-3 leading-tight">Clinical Efficiency</h3>
              <p className="text-gray-500 text-[11px] leading-relaxed font-medium">
                Organize processes using a hospital patient management platform to reduce turnaround times for
                utilization management and to speed up care delivery processes.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-300 border border-[#E8EDF5] hover:shadow-lg">
              <div className="mb-6">
                <Target size={24} className="text-red-500 w-8 h-8" />
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-3 leading-tight">Decision Accuracy</h3>
              <p className="text-gray-500 text-[11px] leading-relaxed font-medium">
                Provides hospital teams with{" "}
                <Link href="/features" className="text-[#3B82F6] hover:underline font-medium">
                  AI diagnostic workflow features,
                </Link>{" "}
                enabling accurate documentation and quicker, informed decision-making.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-300 border border-[#E8EDF5] hover:shadow-lg">
              <div className="mb-6">
                <DollarSign size={24} className="text-green-500 w-8 h-8" />
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-3 leading-tight">Cost Reduction</h3>
              <p className="text-gray-500 text-[11px] leading-relaxed font-medium">
                Maximises resources and aids best patient acquisition and retention software practices by
                enhancing efficiency and patient satisfaction.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-300 border border-[#E8EDF5] hover:shadow-lg">
              <div className="mb-6">
                <ShieldCheck size={24} className="text-blue-500 w-8 h-8" />
              </div>
              <h3 className="text-[15px] font-bold text-gray-900 mb-3 leading-tight">Scalable Systems</h3>
              <p className="text-gray-500 text-[11px] leading-relaxed font-medium">
                Reliable systems chosen by top health care management software companies, allowing hospitals
                to grow while ensuring compliance and operational efficiency.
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
                  src="/images/secure_hospital_data.webp"
                  alt="Safe and Regulated Software"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
              </div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <p className="text-sm font-bold uppercase text-primary">{"Security & Compliance"}</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1E293B] leading-tight">
                Safe and Regulated Hospital Patient Record Reviewing Software
              </h2>
              <div className="space-y-4 text-gray-600 text-base md:text-lg leading-relaxed">
                <p>
                  Built to support controlled healthcare settings, MedReview24UR provides a high level of
                  compliance with clinical documentation and protects sensitive patient information with
                  secure and audit-ready architecture.
                </p>
                <p>
                  Its purpose is to foster modern hospital patient management software ecosystems, allowing
                  hospitals to be regulatory accurate and enhance operational confidence.
                </p>
                <p>
                  The platform is secure with strong security measures and access levels across scalable{" "}
                  <Link href="/" className="text-[#3B82F6] hover:underline font-medium">
                    clinical workflow management systems
                  </Link>{" "}
                  , ensuring the integrity of data, compliance with standards and trusted across all clinical
                  processes and hospital departments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC] w-full overflow-x-clip">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">HOW IT WORKS</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {"Implementing a Documentation Automation Tool for "}
              <br />
              <span className="text-primary">Clinical Efficiency</span>
              {" in 4 Steps"}
            </h2>
          </div>
          <div className="relative pt-15">
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 z-0">
              <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-primary to-blue-600" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 relative z-10">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6A7181] mt-[-28px] flex items-center justify-center text-white shadow-sm transition-transform duration-300 hover:scale-110">
                  <Database size={24} />
                </div>
                <p className="text-xs font-bold tracking-[0.15em] text-gray-400 font-jakarta">01</p>
                <h3 className="text-lg font-bold text-[#1E293B]">Data Integration</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  Integrates securely with hospital and patient management software to enable secure data
                  sharing between clinical documentation and utilization management systems.
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6A7181] mt-[-28px] flex items-center justify-center text-white shadow-sm transition-transform duration-300 hover:scale-110">
                  <Brain size={24} />
                </div>
                <p className="text-xs font-bold tracking-[0.15em] text-gray-400 font-jakarta">02</p>
                <h3 className="text-lg font-bold text-[#1E293B]">AI Training</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  AI models are tailored to hospital-specific workflows, inpatient criteria and compliance
                  metrics for optimal performance.
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6A7181] mt-[-28px] flex items-center justify-center text-white shadow-sm transition-transform duration-300 hover:scale-110">
                  <Zap size={24} />
                </div>
                <p className="text-xs font-bold tracking-[0.15em] text-gray-400 font-jakarta">03</p>
                <h3 className="text-lg font-bold text-[#1E293B]">Real-Time Review</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  AI systems automatically evaluate clinical documentation, allowing immediate use of
                  management recommendations and streamlining patient management processes.
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6A7181] mt-[-28px] flex items-center justify-center text-white shadow-sm transition-transform duration-300 hover:scale-110">
                  <ChartColumn size={24} />
                </div>
                <p className="text-xs font-bold tracking-[0.15em] text-gray-400 font-jakarta">04</p>
                <h3 className="text-lg font-bold text-[#1E293B]">Outcome Optimization</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  Data analytics continuously optimize system performance, enhancing accuracy, compliance and
                  efficiency in hospital patient management software environments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full section-padding overflow-hidden bg-gradient-to-r from-[#0066CC] via-[#4F46E5] to-[#E11D48]">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Scale Up Hospital Productivity using Our Best AI-Powered Tool
          </h2>
          <p className="text-[#FFFFFF] text-base font-normal max-w-4xl mx-auto leading-relaxed mb-10 opacity-80">
            Automate to remove manual inefficiencies and speed up clinical processes. Get quicker decisions,
            enhanced compliance and scalable hospital workflows with our hospital and patient management
            software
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
