import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Clock,
  Cpu,
  Eye,
  Files,
  Search,
  Target,
  TriangleAlert,
  Users,
  Zap,
} from "lucide-react";
import ContactSection from "../components/ContactSection";
import FaqSection from "../components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Smarter AI Healthcare Decision System - About MedReview24UR" },
  description:
    "MedReview24UR is a platform providing AI record review software for hospitals and insurers, automating clinical reviews and improving decision speed.",
  alternates: { canonical: "/about" },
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
      "The return on investment is due to decreased manual effort, increased speed and reduced overtime. It also helps save costs by increasing efficiency and reducing downtime. Over time, it greatly relieves staffing pressures and boosts the bottom line",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#F8FAFC] md:min-h-[110vh] md:py-10 py-20 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/about.webp"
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
                {"Smarter Healthcare Decisions "}
                <br className="hidden md:block" />
                <span className="text-primary">with Medreview24UR</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-black mb-3 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Utilization management can no longer be maintained as the manual clinical reviews are slowing
                down decision-making and burdening healthcare teams. MedReview24UR automates this process
                using AI, which can analyze complicated medical data in real-time.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-black mb-3 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                It converts unstructured information into ordered insights that enable hospitals and insurance
                companies to make admissions faster, prevent burnout, and significantly decrease costs without
                sacrificing quality and compliance of every clinical process.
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

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex flex-col items-center justify-center">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 text-primary mb-6">
                <Building2 size={24} />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-[#1E293B] mb-4 relative inline-block">
                Who We Are
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full" />
              </h2>
            </div>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mt-10 mb-16">
              <Link href="/" className="text-[#3B82F6] hover:underline font-medium">
                MedReview24UR
              </Link>{" "}
              is a technology company dedicated to revolutionising utilization management for hospitals and
              insurers. We provide AI-powered clinical review products to streamline medical information and
              enhance decision-making. Our{" "}
              <Link href="/solution" className="text-[#3B82F6] hover:underline font-medium">
                solution
              </Link>{" "}
              enables utilization teams to be more efficient, less tedious, and more accurate while remaining
              compliant in high-throughput healthcare settings.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding relative overflow-hidden bg-white">
        <div
          className="absolute inset-0 z-0 bg-[url('/images/mission.webp')] bg-cover bg-center bg-no-repeat opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <div className="section-container relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1E293B] mb-4 relative inline-block">
              Changing the Future of Smarter Healthcare
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-full" />
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
            <div className="bg-primary rounded-3xl md:p-10 p-4 text-white flex flex-col gap-6 shadow-xl transition-transform duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-primary">
                <Target size={32} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Mission</h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  We will supply our mission by eradicating inefficiencies in utilization management by the
                  automation of clinical reviews using intelligent technology. We are determined to assist{" "}
                  <Link href="/for-hospital" className="text-white underline font-medium">
                    hospitals
                  </Link>{" "}
                  and insurance companies in cutting the number of manual tasks, increase the speed of
                  decision-making, and achieve accuracy. Our simplification of complicated medical information
                  allows healthcare teams to operate more effectively and comply, be consistent, and achieve
                  high-quality patient outcomes in all workflows.
                </p>
              </div>
            </div>
            <div className="bg-[#E13B53] rounded-3xl md:p-10 p-4 text-white flex flex-col gap-6 shadow-xl transition-transform duration-300 hover:-translate-y-2">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-[#E13B53]">
                <Eye size={32} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Vision</h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  We believe that the future of clinical review lies in automation and a connected intelligent
                  ecosystem to redefine how hospitals and{" "}
                  <Link href="/insurance-companies" className="text-white underline font-medium">
                    insurance companies
                  </Link>{" "}
                  handle clinical review. We aim to facilitate quicker and more precise decision-making and
                  minimise burnout and the cost of operation. By being innovative, we are striving to create a
                  future in which healthcare teams will use smart systems to provide efficient, scalable, and
                  reliable utilization management processes around the world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F8FAFC] w-full relative">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">THE PROBLEM</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              Key Problems Our Automated System Solves
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              Healthcare companies have manual clinical review processes, resulting in slow decision-making
              and operational stress. We use smart automation and data insights to overcome these challenges.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            <div
              className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg text-white"
              style={{ background: "linear-gradient(180deg, #E12454 0%, #95082C 100%)" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <Files size={24} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Manual Overload</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  Manual reviews of unstructured data are time-consuming and inefficient.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg bg-primary text-white">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <Clock size={24} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Slow Decisions</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  Slow review times lead to delays in admission and coverage decisions.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg bg-primary text-white">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <Search size={24} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Data Complexitys</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  Data is dispersed and hard to analyze for accurate decision-making.
                </p>
              </div>
            </div>
            <div className="rounded-2xl p-8 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-2 group shadow-lg bg-primary text-white">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/20 text-white transition-colors duration-300 group-hover:bg-white/30">
                <TriangleAlert size={24} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-bold text-xl leading-tight">Rising Costs</h3>
                <h3 className="text-sm leading-relaxed text-white/90 uppercase" />
                <p className="text-sm leading-relaxed text-white/90">
                  Administrative and overtime costs boost operational costs in healthcare.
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
                src="/images/MediView24.webp"
                alt="Technology Presentation"
                width={560}
                height={400}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold tracking-[0.1em] uppercase text-primary font-jakarta" />
              <h2 className="text-3xl md:text-4xl lg:text-[3rem] font-extrabold text-[#1E293B] leading-tighter text-left">
                {"The Reason Why Healthcare "}
                <br className="hidden md:block" />
                Teams Require Such a<span className="text-primary">{" Solution"}</span>
              </h2>
              <p className="text-gray-500 text-base md:text-lg leading-relaxed text-left">
                Manual chart reviews, wait times, and overtime were overwhelming healthcare teams in
                utilization management. Our software is designed to reduce waste, automate clinical
                decision-making, and enhance accuracy. We aim to help hospitals and insurers gain insights
                more quickly while reducing the workload, costs, and fatigue of review teams.
              </p>
              <ul className="flex flex-col gap-3 space-y-2">
                <li className="flex items-start gap-3 text-left">
                  <span className="flex-shrink-0 mt-1 w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm md:text-base">
                    Reduce manual chart review workload
                  </span>
                </li>
                <li className="flex items-start gap-3 text-left">
                  <span className="flex-shrink-0 mt-1 w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm md:text-base">
                    Speed up decisions for admissions and authorizations
                  </span>
                </li>
                <li className="flex items-start gap-3 text-left">
                  <span className="flex-shrink-0 mt-1 w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm md:text-base">
                    Enhance accuracy and consistency of clinical reviews
                  </span>
                </li>
                <li className="flex items-start gap-3 text-left">
                  <span className="flex-shrink-0 mt-1 w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-gray-600 text-sm md:text-base">
                    Reduce overtime and administrative expenses
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F1F5F980]">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">OUR VALUES</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              Our Innovation-Driven Commitments
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              The principles that guide everything we build at MedReview24UR.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white border border-1 border-[#6A7181] rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-100 group">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-yellow-50 mb-6 transition-transform duration-300 group-hover:scale-110">
                <Zap size={24} className="text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1E293B] mb-4 tracking-tight">Efficiency First</h3>
              <p className="text-[#65758B] text-sm md:text-base leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed font-medium">
                Our mission is to save time, effort and complexity in clinical review processes in hospitals
                and insurance companies.
              </p>
            </div>
            <div className="bg-white border border-1 border-[#6A7181] rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-100 group">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-blue-50 mb-6 transition-transform duration-300 group-hover:scale-110">
                <Target size={24} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1E293B] mb-4 tracking-tight">Evidence-Based</h3>
              <p className="text-[#65758B] text-sm md:text-base leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed font-medium">
                Our vision is to provide well-organized, dependable and precise clinical information that can
                help in making improved and quicker healthcare decisions.
              </p>
            </div>
            <div className="bg-white border border-1 border-[#6A7181] rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-100 group">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-emerald-50 mb-6 transition-transform duration-300 group-hover:scale-110">
                <Users size={24} className="text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1E293B] mb-4 tracking-tight">Human-Centered</h3>
              <p className="text-[#65758B] text-sm md:text-base leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed font-medium">
                We help healthcare professionals decrease burnout and provide relief by minimizing the time
                and effort spent on repetitive and time-consuming clinical review.
              </p>
            </div>
            <div className="bg-white border border-1 border-[#6A7181] rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-100 group">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-purple-50 mb-6 transition-transform duration-300 group-hover:scale-110">
                <Cpu size={24} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1E293B] mb-4 tracking-tight">Future-Ready</h3>
              <p className="text-[#65758B] text-sm md:text-base leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed leading-relaxed font-medium">
                We are devoted to adapting to the developing technology and are constantly striving to perfect
                healthcare systems and utilization management procedures in the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full section-padding overflow-hidden bg-gradient-to-r from-[#0066CC] via-[#4F46E5] to-[#E11D48]">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            {"Start the Revolution in Healthcare "}
            <br />
            Productivity through Smart Automation
          </h2>
          <p className="text-[#FFFFFF] text-base font-normal max-w-4xl mx-auto leading-relaxed mb-10 opacity-80">
            {
              "Streamline utilization management with AI automation to end manual reviews, speed up decision-making, and make better clinical decisions. Begin enhancing your hospital and insurance processes with faster, better and more efficient utilization management. "
            }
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
        eyebrow="Contact Us"
        title="Contact Us to make the"
        highlight="Utilization Review more efficient"
        subtitle="Fill out the form below and our team will get back to you within 24 hours."
      />
      <FaqSection items={faqs} />
    </>
  );
}
