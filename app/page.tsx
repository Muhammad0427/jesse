import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderOpen, Navigation, Sparkles } from "lucide-react";
import AudienceTabs from "./components/AudienceTabs";
import ContactSection from "./components/ContactSection";
import FaqSection from "./components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Best Medical Record Review Software for Smart Workflows" },
  description:
    "Optimize clinical workflows with smart medical record review software built for speed and accuracy. Reduce manual effort and improve healthcare decisions.",
  alternates: { canonical: "/" },
};

const faqs = [
  {
    question: "What is utilization review software and its importance?",
    answer:
      "Utilization review software is used to assist healthcare organizations in reviewing the need and efficiency of medical services. It enhances cost management and compliance and helps in making superior decisions regarding patient care.",
  },
  {
    question: "What is the difference between a utilization review tool and manual review processes?",
    answer:
      "A utilization review tool automates the data analysis and decision workflows and minimises human effort. The manual reviews are slow, can be prone to errors and can hardly be scaled with the growing case volumes.",
  },
  {
    question: "What is the benefit of automated utilization review in terms of turnaround time?",
    answer:
      "Immediate automated patient data utilization is achieved through an AI-based workflow. This minimises delays and allows quicker approvals and clinical decision-making.",
  },
  {
    question: "To what degree is AI accurate in reviewing medical records as compared to human reviewers?",
    answer:
      "The accuracy of AI can be high because it is able to regularly analyze vast amounts of clinical information. It eliminates human error and aids reviewers with quicker and more accurate insights.",
  },
  {
    question: "Is AI-based utilization review software affordable to small healthcare providers?",
    answer:
      "Yes, it saves manual work, operational expenses and the number of staff. This ensures that it is a cost-effective and scalable solution even for small-scale healthcare organizations.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#F8FAFC] md:min-h-[110vh] md:py-10 py-20 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/home.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/60 lg:via-white/30 lg:to-transparent z-0" />
        </div>
        <div className="section-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold md:font-extrabold text-[#1E293B] mb-6 tracking-tight leading-tight">
                <span className="text-[#1E293B]">
                  {"Best "}
                  <span className="text-primary">Medical Record Review</span>
                </span>
                <span className="text-[#1E293B]">{" Software to Support "}</span>
                <span>
                  {"Scalable "}
                  <br />
                  {" Clinical Operations"}
                </span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-black mb-3 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                {
                  "Manual documentation and slow review processes are a major issue in today's healthcare systems, causing delays in making critical decisions. Medical Record Review Software can help to streamline clinical workflows, eliminate data processing delays, enhance speed, and enable accurate, scalable, and compliant healthcare decisions in complex patient environments."
                }
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center bg-primary hover:bg-primary/90 text-white shadow-lg shadow-blue-500/20 gap-2"
                >
                  Start Now
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC] w-full relative">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">THE CHALLENGE</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              The Reason Why Manual Reviews Are Failing Healthcare Systems Nowadays
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              The use of manual clinical review processes imposes delays, errors, and inconsistent
              documentation in healthcare systems. As organizations deal with increasing volumes of cases and
              compliance requirements, they find it difficult to be accurate.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            <div
              className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg text-white"
              style={{ background: "linear-gradient(180deg, #E12454 0%, #95082C 100%)" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Data Fragmentation</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  The patient information is distributed in systems and this delays the effectiveness and
                  accuracy of review.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg bg-primary text-white">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Administrative Burden</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  An extensive manual workload lowers productivity and causes errors in documentation in
                  clinical workflows.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg bg-primary text-white">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Compliance Pressure</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  Complex healthcare processes are sluggish in decision-making due to strict regulations.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg bg-primary text-white">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Limited Automation</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  Clinical environments that are lacking in modern tools decrease scalability and efficiency,
                  thus illustrating gaps in utilization review software systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white w-full">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative w-full rounded-3xl overflow-hidden flex items-center justify-center shadow-xl">
              <Image
                src="/images/ai.webp"
                alt="Artificial intelligence-based Solutions to the Contemporary Medical Reviews"
                width={560}
                height={400}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold tracking-[0.1em] uppercase text-primary font-jakarta">
                THE SOLUTION
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-[3rem] font-extrabold text-[#1E293B] leading-tighter text-left">
                Artificial intelligence-based Solutions to the Contemporary Medical Reviews
              </h2>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed text-left">
                Smart automation is required in modern healthcare organizations to get rid of inefficiencies
                in documentation. Our healthcare utilization management software eases the clinical assessment
                by isolating, examining, and structuring patient information on the fly.
              </p>
              <ul className="flex flex-col gap-3 space-y-2" />
              <div className="text-left">
                <Link href="/solution">
                  <span className="text-primary pb-3.5 rounded-full font-medium transition-all duration-200 flex items-center gap-2 w-fit">
                    Learn More
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </Link>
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
              {" "}
              A Smarter Way to <span className="text-[#3B82F6]">Automate Healthcare</span>
              {" Review Processes"}
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              Our system automates and simplifies complex reviewing processes into structured and automated
              steps to make healthcare efficient through clinical workflow automation software for faster and
              more accurate processing.
            </p>
          </div>
          <div className="relative pt-15">
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200 z-0">
              <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-[#E13B53] to-[#3B82F6]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 relative z-10">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6A7181] mt-[-28px] flex items-center justify-center text-white shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <p className="text-xs font-bold tracking-[0.15em] text-gray-400 font-jakarta">01</p>
                <h3 className="text-lg font-bold text-[#1E293B]">Data Collection</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  Multiple clinical systems are automatically used to gather data.
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6A7181] mt-[-28px] flex items-center justify-center text-white shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
                    <rect x="9" y="9" width="6" height="6" />
                    <line x1="9" y1="1" x2="9" y2="4" />
                    <line x1="15" y1="1" x2="15" y2="4" />
                    <line x1="9" y1="20" x2="9" y2="23" />
                    <line x1="15" y1="20" x2="15" y2="23" />
                    <line x1="20" y1="9" x2="23" y2="9" />
                    <line x1="20" y1="14" x2="23" y2="14" />
                    <line x1="1" y1="9" x2="4" y2="9" />
                    <line x1="1" y1="14" x2="4" y2="14" />
                  </svg>
                </div>
                <p className="text-xs font-bold tracking-[0.15em] text-gray-400 font-jakarta">02</p>
                <h3 className="text-lg font-bold text-[#1E293B]">AI Processing</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  AI reads and derives pertinent medical data in real-time.
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6A7181] mt-[-28px] flex items-center justify-center text-white shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                <p className="text-xs font-bold tracking-[0.15em] text-gray-400 font-jakarta">03</p>
                <h3 className="text-lg font-bold text-[#1E293B]">Insight Review</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  The insights of the review are classified in such a way that they can be readily used to
                  make decisions with the aid of the AI medical record review tool.
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#6A7181] mt-[-28px] flex items-center justify-center text-white shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="12" y1="18" x2="12" y2="12" />
                    <line x1="9" y1="15" x2="12" y2="12" />
                    <line x1="15" y1="15" x2="12" y2="12" />
                  </svg>
                </div>
                <p className="text-xs font-bold tracking-[0.15em] text-gray-400 font-jakarta">04</p>
                <h3 className="text-lg font-bold text-[#1E293B]">Report Generation</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                  Compliance and utilization tracking reports are created through our{" "}
                  <Link href="/solution" className="text-[#3B82F6] hover:underline font-medium">
                    medical review solutions.
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white w-full">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Features</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {" "}
              Scalable Features With Managed Care{" "}
              <span className="text-primary">
                {" "}
                {"Utilization Review "}
                <br className="hidden md:block" />
              </span>
              Smarter
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              Our platform provides powerful automation that is tailored to work in modern clinical settings.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="rounded-2xl h-[220px] p-6 flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1 bg-gradient-to-br from-[#E13B53] to-[#C0184F] text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Real-Time Processing</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Real-time handling of clinical records offers quicker and more precise decision-making in
                  the workflow, supported by advanced capabilities described on our{" "}
                  <Link href="/features" className="text-white underline font-medium">
                    Features Page.
                  </Link>
                </p>
              </div>
            </div>
            <div className="rounded-2xl h-[220px] p-6 flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1 bg-primary text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Data Structuring</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Efficient clinical data extraction software is used to systematize complicated patient data.
                </p>
              </div>
            </div>
            <div className="rounded-2xl h-[220px] p-6 flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1 bg-primary text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Workflow Integration</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Systems that are integrated with utilization review improve workflow in healthcare
                  decisions.
                </p>
              </div>
            </div>
            <div className="rounded-2xl h-[220px] p-6 flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1 bg-primary text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Compliance Review</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {
                    "Make sure that all clinical assessments are in line with necessary healthcare rules and standards of quality. "
                  }
                </p>
              </div>
            </div>
            <div className="rounded-2xl h-[220px] p-6 flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1 bg-primary text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Scalable Operations</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Managed care utilization review software enhances efficiency in operations.
                </p>
              </div>
            </div>
            <div className="rounded-2xl h-[220px] p-6 flex flex-col gap-4 transition-transform duration-300 hover:-translate-y-1 bg-primary text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">AI Documentation</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {
                    "The current systems utilizing healthcare AI for clinical documentation review guarantee cleaner, quicker, and more credible clinical documentation procedures "
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC] w-full overflow-hidden">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Product Preview</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {"Watch How AI Transforms the "}
              <span className="text-primary">Medical Review Processes</span>
              {" in Real Time"}
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              See automation in action and how it can change the clinical documentation and review process in
              real-time.
            </p>
          </div>
          <div className="relative mx-auto bg-[#111827] rounded-[2rem] p-6 md:p-12 lg:p-16 shadow-2xl border border-gray-800">
            <div className="absolute top-4 right-4 md:top-6 md:right-8 z-30">
              <div className="flex items-center gap-2 bg-white rounded-md px-3 py-1.5 md:px-5 md:py-2.5 shadow-xl border border-gray-100 transition-transform hover:scale-105 cursor-default">
                <Sparkles size={24} className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#E13B53]" />
                <span className="text-[10px] md:text-sm font-semibold text-[#1E293B] whitespace-nowrap">
                  Key Insights Highlighted
                </span>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-8 z-30">
              <div className="flex items-center gap-2 bg-white rounded-md px-3 py-1.5 md:px-5 md:py-2.5 shadow-xl border border-gray-100 transition-transform hover:scale-105 cursor-default">
                <FolderOpen size={24} className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#10B981]" />
                <span className="text-[10px] md:text-sm font-semibold text-[#1E293B] whitespace-nowrap">
                  Organized Records
                </span>
              </div>
            </div>
            <div className="absolute bottom-4 right-4 md:bottom-6 md:right-8 z-30">
              <div className="flex items-center gap-2 bg-white rounded-md px-3 py-1.5 md:px-5 md:py-2.5 shadow-xl border border-gray-100 transition-transform hover:scale-105 cursor-default">
                <Navigation size={24} className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#3B82F6]" />
                <span className="text-[10px] md:text-sm font-semibold text-[#1E293B] whitespace-nowrap">
                  Fast Navigation
                </span>
              </div>
            </div>
            <div className="relative mt-8 mb-8 md:mt-4 md:mb-4 rounded-xl overflow-hidden shadow-2xl border border-white/5">
              <section className="w-full bg-white py-10">
                <div className="container mx-auto px-4 md:px-6 lg:px-8">
                  <div className="relative max-w-6xl mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-gray-100">
                    <video
                      className="w-full h-full object-cover"
                      src="/video/intro.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                    />
                  </div>
                </div>
              </section>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/5 blur-[100px] pointer-events-none" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F3F4F680] w-full">
        <div className="section-container">
          <div className="text-center mb-10 md:mb-6">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E13B53] mb-3 font-jakarta">
              USE CASES
            </p>
            <h2 className="text-3xl font-sans md:text-4xl lg:text-4xl font-extrabold text-[#1E293B] leading-tight">
              Who is a Beneficiary of Our <span className="text-primary">{" Clinical Automation"}</span>
              {" Platform?"}
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-2xl mx-auto">
              <Link href="/about" className="text-[#3B82F6] hover:underline font-medium">
                Medreview24UR’s
              </Link>{" "}
              software is used by organizations with large-scale clinical and administrative review processes.
            </p>
          </div>
          <AudienceTabs />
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
              <p className="text-sm font-bold uppercase text-primary">Next-Gen Efficiency</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] leading-tight">
                Next-Gen Clinical Efficiency using Smart Medical Record Review Platform
              </h2>
              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                <p>
                  In the contemporary healthcare setting, there is an increasing pressure on healthcare
                  organizations to enhance accuracy, lower costs, and speed up clinical decision-making.
                </p>
                <p>
                  Through our medical record review software, we can fully automate all processes of reviewing
                  medical documentation. It incorporates state-of-the-art AI to manipulate both structured and
                  unstructured data effectively, guaranteeing an increase in insights and improved results.
                </p>
                <p>
                  Teams can remove the manual bottlenecks in the process and concentrate on patient care with
                  the help of tools such as the{" "}
                  <Link href="/for-hospital" className="text-[#3B82F6] hover:underline font-medium">
                    {" "}
                    patient management software
                  </Link>{" "}
                  .The system can be scaled to fit the healthcare environment of the hospital and insurance,
                  and thus is ideal in small-scale healthcare.
                </p>
                <p className="text-[#1E293B]">
                  Intelligence in conjunction with automation enables organizations to be more productive and
                  enhance compliance levels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full section-padding overflow-hidden bg-gradient-to-r from-[#0066CC] via-[#4F46E5] to-[#E11D48]">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Enhance Your Healthcare Review Processes
            <br />
            using Smart Automation
          </h2>
          <p className="text-[#FFFFFF] text-base font-normal max-w-4xl mx-auto leading-relaxed mb-10 opacity-80">
            {"Begin implementing the use of medical record review software today to facilitate workflow, "}
            <br className="hidden md:block" />
            save money, and enhance clinical accuracy throughout your company.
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

      <ContactSection
        eyebrow="Get Access"
        title="Get Immediate Access to"
        highlight="Smarter Medical Records Processing"
        subtitle="Fill out the form below and our team will get back to you within 24 hours."
      />
      <FaqSection items={faqs} />
    </>
  );
}
