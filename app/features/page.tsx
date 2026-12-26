import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Database,
  Eye,
  FileText,
  ScanText,
  ShieldCheck,
  Zap,
} from "lucide-react";
import ContactSection from "../components/ContactSection";
import FaqSection from "../components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Tech Healthcare Features by AI in Medical Records Retrieval" },
  description:
    "AI in medical records retrieval helps organizations manage record requests efficiently through automated workflows, secure handling, and accuracy.",
  alternates: { canonical: "/features" },
};

const faqs = [
  {
    question: "How is AI being used in medical records retrieval systems, and how does it function?",
    answer:
      "The use of AI in medical records retrieval involves NLP, OCR, and LLM pipelines for processing unstructured clinical data. It transforms messy data into organized, searchable information, enabling quick access and decision-making.",
  },
  {
    question: "What are the benefits of using AI for medical records retrieval in healthcare?",
    answer:
      "It streamlines data extraction and workflows, enhancing speed, accuracy, and efficiency. Healthcare teams achieve real-time insights, streamline manual tasks and improve overall clinical performance.",
  },
  {
    question: "Will AI medical record summaries be able to substitute for manual review?",
    answer:
      "AI summaries drastically cut down on manual work by filtering out pertinent clinical insights rapidly. However, they are best used to support human validation for accuracy and critical decision-making.",
  },
  {
    question: "What are some of the key considerations for the cost of AI healthcare automation platforms?",
    answer:
      "Prices vary based on data volume, integration complexity, customization, and feature requirements. Other considerations are compliance requirements, scalability, and automation between workflows.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="relative w-full md:min-h-[90vh] md:py-10 py-20 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#e0e7ff] via-[#f8fafc] to-[#ffffff]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/features.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-white/40 md:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white/60 lg:via-white/30 lg:to-transparent opacity-80 md:opacity-100" />
        </div>
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="section-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="col-span-12 lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C3D8F5] mb-3 bg-white/50 backdrop-blur-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-wider text-primary uppercase">
                  🔬 Core Feature
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold md:text-5xl lg:text-[4rem] md:font-extrabold text-[#1E293B] mb-6 tracking-tight leading-tight">
                Technical Healthcare Features Powered by
                <br /> <span className="text-primary">{"AI in Medical Records "}</span>Retrieval
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-black mb-5 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Leverage the power of advanced NLP, OCR, and LLM pipelines to unlock the true potential of AI
                in medical records retrieval. MedReview24UR transforms the complex landscape of clinical data
                into structured intelligence, streamlining processes, enhancing precision, and empowering
                real-time, data-driven decisions in healthcare systems.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
                <Link
                  href="/get-started"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center bg-primary hover:bg-primary/90 text-white shadow-lg shadow-blue-500/20 gap-2"
                >
                  Get Started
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
            <p className="text-sm font-bold uppercase text-primary mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              Core Capabilities of <span className="text-primary">AI Infrastructure</span>
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              <Link href="/" className="text-primary hover:underline font-bold">
                MedReview24UR
              </Link>{" "}
              delivers deep technical functionality built on a scalable AI architecture. Every capability is
              designed for precision, speed and conformance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-16">
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-primary transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1A1A2E]">
                <ScanText size={20} className="text-white" />
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1A1A2E] tracking-tight">Smart Extraction</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Extracts the important information from less-structured records.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Uses OCR and NLP pipelines
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Recognizes important clinical data
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Saves time in manual data processing
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Facilitates Smart data extraction for healthcare
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-[#E02020] transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1A1A2E]">
                <FileText size={20} className="text-white" />
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1A1A2E] tracking-tight">Record Summarization</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Generates a concise AI medical record summary
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Uses an LLM-based contextual understanding engine.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Quickly reduces complex patient history
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Supports AI to summarize medical records workflows
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Uses summary information to inform decision-making
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-primary transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1A1A2E]">
                <Zap size={20} className="text-white" />
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1A1A2E] tracking-tight">Workflow Automation</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Reduces repetitive clinical documentation tasks
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Integrates clinical documentation automation software systems
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Saves a lot of time in admin across teams
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Enables AI tools for automating healthcare documentation
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Increases the efficiency of medical operations
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-[#E02020] transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1A1A2E]">
                <Database size={20} className="text-white" />
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1A1A2E] tracking-tight">Data Structuring</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Transforms unstructured data into structured data
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Maps products to health care data standards
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Enables AI-powered medical records review processes
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Improves interaction between health care systems
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Supports Scalable Data Processing Pipelines
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-primary transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1A1A2E]">
                <ShieldCheck size={20} className="text-white" />
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1A1A2E] tracking-tight">Compliance Engine</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Maintains an audit history of all transactions
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Supports automated document retention healthcare records
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Ensures data is stored securely and adheres to regulations
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Safeguards personal patient data in a safe way
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border-l-4 border-l-[#E02020] transition-all duration-300 hover:scale-[1.02] flex flex-col gap-4 shadow-sm border border-slate-100">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1A1A2E]">
                <Eye size={20} className="text-white" />
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1A1A2E] tracking-tight">Review Intelligence</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Powers intelligent clinical review and validation workflows
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Recognizes contradictory information and gaps in information
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Facilitates clinical validation and accuracy checks
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Enhances AI tools for summarizing medical records
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={14} className="text-[#1A6FD4] mt-1 flex-shrink-0" />
                    <span className="text-slate-500 text-[13px] leading-tight font-medium">
                      Supports decision-making in real-time
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2">
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl transition-all duration-500 group-hover:bg-primary/10" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
                  <Image
                    src="/images/feature1.webp"
                    alt="Smart Clinical Summarization"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1A1A2E] leading-[1.1] tracking-tight">
                {"Smart Summarization for "}
                <span className="text-primary">Faster Clinical Reviews</span>
              </h2>
              <div className="space-y-4">
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                  We leverage cutting-edge LLM models to transform dense, unstructured patient records into
                  clear and structured summaries. Clinicians can draw important conclusions within a few
                  seconds, decrease the cognitive burden and increase the accuracy of decision making.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                  The system also provides AI medical record summarization to streamline workflows and enhance
                  speed in high-volume clinical review settings, while maintaining clarity and consistency in
                  outputs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">Use Cases</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              {" "}
              <span className="text-primary">{"Medical Record "}</span>AI can be used in a variety of
              Industries in different ways
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              One platform supporting two critical healthcare workflows
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <div className="bg-[#F0F7FF] border-[#B8D0F0] border rounded-2xl p-8 flex flex-col h-full shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Building2 size={24} className="text-primary" />
                </div>
                <h3 className="text-2xl font-black tracking-tight" style={{}}>
                  For Hospitals
                </h3>
              </div>
              <div className="space-y-6 flex-grow mb-4">
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#4991CE" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Use medical records review workflows with AI
                    to automate patient chart reviews.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#4991CE" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Facilitate quicker diagnosis by integrating
                    an AI medical record summarization tool.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#4991CE" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Enhance clinical workflows with faster data
                    handling and optimised documentation processes.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#4991CE" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" />{" "}
                    {"Save doctors' time with an AI-powered healthcare documentation tool."}
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#4991CE" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Improve data accuracy through intelligent
                    data extraction for healthcare processes.
                  </p>
                </div>
              </div>
              <Link
                href="/for-hospital"
                className="w-fit rounded-xl py-4 px-6 text-white text-sm font-bold shadow-lg transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: "#4991CE" }}
              >
                Read more
              </Link>
            </div>
            <div className="bg-[#FFF5F5] border-[#F5C6C6] border rounded-2xl p-8 flex flex-col h-full shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                  <Building2 size={24} className="text-[#E02020]" />
                </div>
                <h3 className="text-2xl font-black tracking-tight" style={{}}>
                  For Insurance Teams
                </h3>
              </div>
              <div className="space-y-6 flex-grow mb-4">
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#E02020" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Optimize processing times with advanced
                    automated review capabilities.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#E02020" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Integrate AI summarization into underwriting
                    processes to enhance decision-making.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#E02020" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Reduce review times using automated medical
                    record review software solutions for{" "}
                    <Link href="/insurance-companies" className="text-primary hover:underline font-medium">
                      insurance companies
                    </Link>
                    .{" "}
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#E02020" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Ensure consistency and accuracy across all
                    review workflows.
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div
                    className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#E02020" }}
                  >
                    <ArrowRight size={12} className="text-white" />
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <span className="font-bold text-slate-800" /> Use intelligent data extraction to get key
                    insights for healthcare workflows.
                  </p>
                </div>
              </div>
              <Link
                href="/insurance-companies"
                className="w-fit rounded-xl py-4 px-6 text-white text-sm font-bold shadow-lg transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: "#E02020" }}
              >
                Read more
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              How Intelligent{" "}
              <span className="text-primary">
                {"Medical "}
                <span className="text-black">Data</span>
                {" Automation"}
              </span>{" "}
              Works
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              An automated AI pipeline that converts raw medical data to actionable intelligence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="relative p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center text-center border-[#E8EDF5] bg-white">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-6 shadow-md"
                style={{ background: "linear-gradient(139.6deg, #1A6FD4 0%, #E02020 100%)" }}
              >
                1
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-4">Data Ingestion</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                It seamlessly fetches unstructured medical information from various sources such as EHR
                systems.
              </p>
            </div>
            <div className="relative p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center text-center border-primary shadow-lg shadow-blue-50">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-6 shadow-md"
                style={{ background: "linear-gradient(139.6deg, #1A6FD4 0%, #E02020 100%)" }}
              >
                2
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-4">AI Processing</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                Efficiently uses NLP, OCR and intelligent data extraction for healthcare workflow.
              </p>
            </div>
            <div className="relative p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center text-center border-[#E8EDF5] bg-white">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-6 shadow-md"
                style={{ background: "linear-gradient(139.6deg, #1A6FD4 0%, #E02020 100%)" }}
              >
                3
              </div>
              <h3 className="text-xl font-bold text-[#1A1A2E] mb-4">Final Insight</h3>
              <p className="text-sm text-[#666666] leading-relaxed">
                Produces outputs, summaries and insights for prompt clinical decision-making in structured
                form.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#F7F9FC]">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-1/2">
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl transition-all duration-500 group-hover:bg-primary/10" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
                  <Image
                    src="/images/feature1.webp"
                    alt="Secure Document Retention System"
                    width={800}
                    height={800}
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1A1A2E] leading-[1.1] tracking-tight">
                {"A Fully Automated Document "}
                <span className="text-primary">Retention System</span>
                {" to Secure Documents"}
              </h2>
              <div className="space-y-4">
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                  With automated document retention healthcare records, our platform guarantees that
                  information is kept safely and securely.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                  Documents are encrypted, indexed and regularly monitored via audit logs, allowing healthcare
                  organisations to ensure compliance, long-term data integrity and gain instant access to
                  information whenever needed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full section-padding overflow-hidden bg-gradient-to-r from-[#0066CC] via-[#4F46E5] to-[#E11D48]">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Harness the full potential of AI-powered medical insights
          </h2>
          <p className="text-[#FFFFFF] text-base font-normal max-w-4xl mx-auto leading-relaxed mb-10 opacity-80">
            {
              "Empower clinical systems with cutting-edge automation and intelligent data features available in our "
            }
            <Link href="/solution" className="text-white underline font-bold">
              clinical data review solutions
            </Link>
            . By leveraging AI in medical records retrieval, the platform provides faster insights, boosts
            accuracy, and ensures scalable performance, all while allowing organizations to streamline
            workflows and make timely, data-driven decisions.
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
        title="Get a Hands-On Walkthrough of Our"
        highlight="AI Platform"
        subtitle="Fill out the form below and our team will get back to you within 24 hours."
      />
      <FaqSection items={faqs} />
    </>
  );
}
