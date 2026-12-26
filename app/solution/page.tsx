import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Brain,
  Clock,
  Files,
  Folder,
  Lock,
  Search,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import ContactSection from "../components/ContactSection";
import FaqSection from "../components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Medical Review Solutions for Accurate Utilization Management" },
  description:
    "Improve utilization management with AI-powered medical review solutions that automate clinical reviews, reduce delays, and ensure accurate decisions.",
  alternates: { canonical: "/solution" },
};

const faqs = [
  {
    question: "How does automated medical document review help healthcare?",
    answer:
      "It helps automate the extraction and interpretation of data from medical charts, saving time on chart review. This results in quicker decision-making, reduced errors and improved healthcare efficiency. In all, it allows health care providers to work with more patients without added burden.",
  },
  {
    question: "How does AI help reduce administrative burden in insurance workflows?",
    answer:
      "AI removes the need to manually review medical records and automate data extraction. This saves time, increases accuracy and allows staff to focus on other tasks. It also speeds up approvals and enhances workflow efficiency.",
  },
  {
    question: "Can AI reduce delays in insurance medical record reviews?",
    answer:
      "Yes, AI instantly pulls out key clinical data for decision-making. This helps speed up claims and approval processes. This allows insurance teams to approve cases more quickly and efficiently.",
  },
  {
    question: "How do AI solutions for review of clinical data work?",
    answer:
      "AI automatically reviews and extracts clinical information from medical documents. It then presents summaries of the data in a format suitable for decision-making. This allows quicker and more uniform reviews of complex medical cases.",
  },
  {
    question: "Can AI medical review systems maintain audit-ready documentation?",
    answer:
      "Absolutely, AI systems keep detailed, trackable documentation of data reviewed. This guarantees uniformity, transparency and audit readiness. It helps avoid compliance issues by keeping proper records.",
  },
  {
    question:
      "What is the return of investment (ROI) for hospitals and insurance companies that adopt clinical data review solutions?",
    answer:
      "The return on investment is due to decreased manual effort, increased speed and reduced overtime. It also helps save costs by increasing efficiency and reducing downtime. Over time, it greatly relieves staffing pressures and boosts the bottom line.",
  },
];

export default function SolutionPage() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#F8FAFC] md:min-h-[110vh] md:py-10 py-20 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/solution.webp"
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
                {"Organize Complex Healthcare "}
                <br className="hidden md:block" />
                {"Data Using "}
                <span className="text-primary">Medical Review Solutions</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-black mb-3 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Healthcare companies are growing in their need to review large amounts of clinical information
                rapidly and efficiently, particularly in the area of utilization management. This manual
                review process is time-consuming, causing delays, fatigue and increased costs.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-black mb-3 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Medical review solutions help insurance and hospital systems automate clinical reviews, make
                quicker admission decisions and increase the accuracy of complex healthcare processes while
                ensuring compliance and consistency.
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

      <section className="section-padding bg-white w-full">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative w-full rounded-3xl overflow-hidden flex items-center justify-center shadow-xl">
              <Image
                src="/images/for-insurance-reviewers.webp"
                alt="Minimizing the Manual Labor in Insurance Record Reviews"
                width={560}
                height={400}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl md:text-4xl lg:text-[3rem] font-extrabold text-[#1E293B] leading-tighter text-left">
                Minimizing the Manual Labor in Insurance Record Reviews
              </h2>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed text-left">
                Insurance reviewers review patient medical records for hours to determine eligibility and
                coverage for admission. Using automated medical record review supports rapid and accurate
                decision-making by removing manual review.
              </p>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed text-left">
                Automated systems for medical record review{" "}
                <Link href="/insurance-companies" className="text-[#3B82F6] hover:underline font-medium">
                  for insurance companies
                </Link>{" "}
                help teams process large volumes of patient data quickly and accurately. They simplify
                administrative workflows, improve consistency across insurance operations, and ensure full
                compliance with regulatory requirements while reducing manual effort and delays.
              </p>

              <div className="text-left">
                <Link href="/features">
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

      <section className="py-10 bg-white overflow-hidden">
        <div className="section-container text-center">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">From Chaos to</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {" Advancing Medical Record Reviewing Using "}
              <span className="text-primary">Structured Medical Data</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              {
                "Clinical data can be dispersed across different information systems, making it hard to assess and respond to quickly. Medical document automation streamlines the process of reviewing and acting on data, delivering clear, highlighted summaries of unstructured information, enabling quicker, more confident decision-making, and eliminating the need to spend time reviewing charts. "
              }
            </p>
          </div>
          <div className="relative mx-auto group">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-gray-100 bg-black/5">
              <Image
                src="/images/clarity.webp"
                alt="From Chaos to Clarity Visualization"
                width={1200}
                height={600}
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
            <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 w-full">
              <div className="flex flex-wrap justify-center gap-4">
                <div className="bg-white px-6 py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 transform transition-transform duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                    <Brain size={20} />
                  </div>
                  <span className="font-bold text-[#1E293B]">AI Insights</span>
                </div>
                <div className="bg-white px-6 py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 transform transition-transform duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-red-600">
                    <Folder size={20} />
                  </div>
                  <span className="font-bold text-[#1E293B]">Organized Records</span>
                </div>
              </div>
              <div className="bg-white px-6 py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 transform transition-transform duration-300 hover:-translate-y-1">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <Zap size={20} />
                </div>
                <span className="font-bold text-[#1E293B]">Faster Processing</span>
              </div>
            </div>
          </div>
          <div className="pb-16 mt-20 md:pb-12" />
        </div>
      </section>

      <section className="section-padding bg-white w-full">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative w-full rounded-3xl overflow-hidden flex items-center justify-center shadow-xl lg:order-last">
              <Image
                src="/images/for-hospital.webp"
                alt="Enhancing the Efficiency of Hospitals Through Smart Processing of Records"
                width={560}
                height={400}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl md:text-4xl lg:text-[3rem] font-extrabold text-[#1E293B] leading-tighter text-left">
                Enhancing the Efficiency of Hospitals Through Smart Processing of Records
              </h2>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed text-left">
                Hospitals care for high patient volumes, face stringent compliance demands, and have complex
                utilization review processes.{" "}
                <Link href="/for-hospital" className="text-[#3B82F6] hover:underline font-medium">
                  Medical record reviews for hospitals
                </Link>{" "}
                assist with quicker determination of eligibility for admission and reduce red tape. Removing
                the need for manual chart reviews allows healthcare professionals to better coordinate, speed
                up processes, and lower staff fatigue while ensuring quality and consistency in healthcare.
              </p>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed text-left">
                AI for medical records review can help clinical teams with coordination, streamlining, and
                standardizing data across departments.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white w-full">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative w-full rounded-3xl overflow-hidden flex items-center justify-center shadow-xl">
              <Image
                src="/images/for-physicians.webp"
                alt="AI-Powered Decision Making for Utilization Review Teams"
                width={560}
                height={400}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl md:text-4xl lg:text-[3rem] font-extrabold text-[#1E293B] leading-tighter text-left">
                {"AI-Powered Decision Making for Utilization Review Teams "}
              </h2>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed text-left">
                Medical records review teams can spend hours reviewing voluminous medical records to make
                decisions regarding inpatient admission. AI-powered medical records review can help these
                teams quickly identify and flag key clinical indicators and information.
              </p>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed text-left">
                By medical document review automation, teams can increase productivity and efficiency, and
                improve consistency while reducing delays and overtime in the review process.
              </p>

              <div className="text-left">
                <Link href="/features">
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

      <section className="section-padding bg-[#F8FAFC] w-full relative">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              Using Smart Technology to Improve Utilization Review
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              Artificial intelligence for utilization management delivers higher speed, accuracy and
              efficiency in{" "}
              <Link href="/insurance-companies" className="text-[#3B82F6] hover:underline font-medium">
                insurance record management system
              </Link>{" "}
              processes, and reduces manual labour and burnout.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            <div
              className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg text-white"
              style={{ background: "linear-gradient(180deg, #E12454 0%, #95082C 100%)" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <Files size={24} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Faster Decisions</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  Medical document automation speeds up clinical reviews and time to admission and coverage
                  decisions.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg bg-primary text-white">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <Clock size={24} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Improved Accuracy</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  A clinical data management solution increases accuracy by reducing human error in the
                  assessment of complex records.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg bg-primary text-white">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <Search size={24} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Cost Efficiency</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  Optimizing processes eliminates the need for overtime and administrative time, saving
                  companies a substantial amount each year.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {" "}
              {"Why Select "}
              <span className="text-primary">{"MedReview24UR "}</span>
              {" as a solution "}
              <br />
              {" to Advanced Utilization Management Solutions"}
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              Hospital and insurance company clinical teams are often overwhelmed with a deluge of clinical
              information, resulting in delays, burnout and poor utilization management.{" "}
              <Link href="/" className="text-[#3B82F6] hover:underline font-medium">
                Medreview24UR
              </Link>{" "}
              leverages smart automation to automate clinical decision-making and manual tasks in workflows.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white border border-1 border-[#6A7181] rounded-3xl p-8 flex flex-col items-start text-start transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
              <div className="w-16 h-16 rounded-2xl bg-blue-50/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Bot size={24} className="text-primary" />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold font-sans text-[#1E293B] leading-tight group-hover:text-[#3B82F6] transition-colors duration-300">
                  Smart Automation
                </h3>
                <p className="text-gray-500 text-[15px] font-sans leading-relaxed">
                  Automation streamlines manual processes with medical review solutions, increasing efficiency
                  in utilization review processes.
                </p>
              </div>
            </div>
            <div className="bg-white border border-1 border-[#6A7181] rounded-3xl p-8 flex flex-col items-start text-start transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
              <div className="w-16 h-16 rounded-2xl bg-blue-50/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target size={24} className="text-primary" />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold font-sans text-[#1E293B] leading-tight group-hover:text-[#3B82F6] transition-colors duration-300">
                  Data Precision
                </h3>
                <p className="text-gray-500 text-[15px] font-sans leading-relaxed">
                  Improves decision accuracy through clinical data review solutions, facilitating{" "}
                  <Link href="/features" className="text-[#3B82F6] hover:underline font-medium">
                    accurate review of medical documentation.
                  </Link>
                </p>
              </div>
            </div>
            <div className="bg-white border border-1 border-[#6A7181] rounded-3xl p-8 flex flex-col items-start text-start transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
              <div className="w-16 h-16 rounded-2xl bg-blue-50/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Lock size={24} className="text-primary" />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold font-sans text-[#1E293B] leading-tight group-hover:text-[#3B82F6] transition-colors duration-300">
                  System Integration
                </h3>
                <p className="text-gray-500 text-[15px] font-sans leading-relaxed">
                  Connects with hospital and insurance systems to enable faster, more integrated medical
                  decision-making.
                </p>
              </div>
            </div>
            <div className="bg-white border border-1 border-[#6A7181] rounded-3xl p-8 flex flex-col items-start text-start transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">
              <div className="w-16 h-16 rounded-2xl bg-blue-50/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Sparkles size={24} className="text-primary" />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold font-sans text-[#1E293B] leading-tight group-hover:text-[#3B82F6] transition-colors duration-300">
                  Scalable Performance
                </h3>
                <p className="text-gray-500 text-[15px] font-sans leading-relaxed">
                  Scalable to meet the demands of increasing healthcare costs and needs while delivering
                  faster, accurate, and consistent UM operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full section-padding overflow-hidden bg-gradient-to-r from-[#0066CC] via-[#4F46E5] to-[#E11D48]">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Start Modernizing Healthcare Processes
            <br />
            using Medical Review Solutions
          </h2>
          <p className="text-[#FFFFFF] text-base font-normal max-w-4xl mx-auto leading-relaxed mb-10 opacity-80">
            Optimize clinical documentation and maximise efficiency{" "}
            <Link href="/for-hospital" className="text-white underline font-medium">
              for hospital
            </Link>{" "}
            and insurance workflows. Medical review solutions help healthcare organisations eliminate
            bottlenecks, increase efficiency and drive cost savings through smart, AI-powered clinical review
            tools.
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
        title="Contact Us to make the Utilization Review more efficient"
        subtitle="Fill out the form below and our team will get back to you within 24 hours."
      />
      <FaqSection items={faqs} />
    </>
  );
}
