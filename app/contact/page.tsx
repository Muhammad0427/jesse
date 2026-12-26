import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, DollarSign, Headphones, LifeBuoy, Mail, MessageSquare } from "lucide-react";
import ContactSection from "../components/ContactSection";
import FaqSection from "../components/FaqSection";

export const metadata: Metadata = {
  title: { absolute: "Contact MedReview24UR | Talk to Our AI Experts" },
  description:
    "Contact MedReview24UR to request a personalized demo and discover how our AI-powered medical review and utilization management platform works.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  {
    question: "How does medreview24UR work?",
    answer:
      "medreview24UR uses advanced AI to process unstructured medical records, extracting key clinical data and generating concise, actionable summaries for medical reviewers.",
  },
  {
    question: "How fast is the processing time?",
    answer:
      "Our AI can process and summarize hundreds of pages of medical records in seconds, significantly reducing the manual effort required for complex medical reviews.",
  },
  {
    question: "Can I integrate medreview24UR with my existing systems?",
    answer:
      "Yes, medreview24UR is built with API-first architecture, allowing seamless integration with EHRs, case management systems, and other healthcare IT infrastructure.",
  },
  {
    question: "What support options are available?",
    answer:
      "We offer 24/7 technical support, dedicated account managers for enterprise clients, and a comprehensive knowledge base to ensure your team's success.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "Yes, we offer custom-tailored pilot programs for organizations to experience the power of medreview24UR with their own data before committing to a full rollout.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/contactbanner.webp"
            alt="Contact Hero Banner"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-white/10" />
        </div>
        <div className="section-container relative z-10 text-center">
          <div className="max-w-4xl mx-auto flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h1 className="text-4xl md:text-[56px] font-sans font-extrabold text-[#1E293B] leading-tight tracking-tight font-sans">
                {"Get in Touch with "}
                <span className="text-primary">Medreview24UR</span>
              </h1>
              <p className="text-gray-500 text-lg md:text-xl font-sans max-w-2xl mx-auto font-medium leading-relaxed">
                {
                  "We're here to help you simplify medical reviews and transform your healthcare workflow with intelligent technology."
                }
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-10 mt-4">
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-xl border border-gray-200 shadow-blue-500/5 flex items-center justify-center text-gray-400 group-hover:text-[#3B82F6] group-hover:shadow-blue-500/10 transition-all duration-300 transform group-hover:-translate-y-1">
                  <Mail size={24} className="text-primary" />
                </div>
                <span className="text-sm font-bold text-gray-400 font-sans font-semibold text-[#67717E] tracking-widest font-sans">
                  Email Us
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-xl border border-gray-200 shadow-blue-500/5 flex items-center justify-center text-gray-400 group-hover:text-[#3B82F6] group-hover:shadow-blue-500/10 transition-all duration-300 transform group-hover:-translate-y-1">
                  <Headphones size={24} className="text-primary" />
                </div>
                <span className="text-sm font-bold text-gray-400 font-sans font-semibold text-[#67717E] tracking-widest font-sans">
                  Support
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-xl border border-gray-200 shadow-blue-500/5 flex items-center justify-center text-gray-400 group-hover:text-[#3B82F6] group-hover:shadow-blue-500/10 transition-all duration-300 transform group-hover:-translate-y-1">
                  <MessageSquare size={24} className="text-primary" />
                </div>
                <span className="text-sm font-bold text-gray-400 font-sans font-semibold text-[#67717E] tracking-widest font-sans">
                  Live Chat
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection title="Send us a message" subtitle="Fill in the form and we'll respond promptly." />
      <section className="bg-white">
        <div className="section-container text-center">
          <div className="mb-8 text-center">
            <p className="text-sm font-bold uppercase text-primary mb-3">QUICK ACTIONS</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-4 leading-tight">
              How Can We Help?
            </h2>
            <p className="text-[#666666] text-sm md:text-base max-w-4xl mx-auto leading-relaxed">
              {"Choose the option that best fits your needs and we'll connect you with the right team."}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-primary rounded-3xl p-10 flex flex-col items-start text-left gap-8 text-white shadow-2xl shadow-blue-500/10 transform transition-transform duration-300 hover:-translate-y-2 group">
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-primary shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Calendar size={28} />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-bold font-sans">Request a Demo</h3>
                <p className="text-white/90 text-[15px] leading-relaxed font-sans font-medium">
                  See medreview24UR in action with a personalized walkthrough tailored to your workflow.
                </p>
              </div>
              <Link
                href="#message"
                className="w-fit mt-auto py-3 px-6 rounded-xl border border-white/50 font-bold hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center gap-2 group/btn group-hover:border-white"
              >
                Book a Demo
                <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="bg-[#B6162D] rounded-3xl p-10 flex flex-col items-start text-left gap-8 text-white shadow-2xl shadow-red-500/10 transform transition-transform duration-300 hover:-translate-y-2 group">
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-[#B6162D] shadow-lg group-hover:scale-110 transition-transform duration-300">
                <DollarSign size={28} />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-bold font-sans">Sales Inquiry</h3>
                <p className="text-white/90 text-[15px] leading-relaxed font-sans font-medium">
                  {"Get custom pricing and learn how medreview24UR fits your organization's needs."}
                </p>
              </div>
              <Link
                href="#message"
                className="w-fit mt-auto py-3 px-6 rounded-xl border border-white/50 font-bold hover:bg-white hover:text-[#B6162D] transition-all duration-300 flex items-center justify-center gap-2 group/btn group-hover:border-white"
              >
                Talk to Sales
                <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="bg-primary rounded-3xl p-10 flex flex-col items-start text-left gap-8 text-white shadow-2xl shadow-blue-500/10 transform transition-transform duration-300 hover:-translate-y-2 group">
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-primary shadow-lg group-hover:scale-110 transition-transform duration-300">
                <LifeBuoy size={28} />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-bold font-sans">Customer Support</h3>
                <p className="text-white/90 text-[15px] leading-relaxed font-sans font-medium">
                  Need help? Our expert support team is ready to assist you.
                </p>
              </div>
              <Link
                href="#message"
                className="w-fit mt-auto py-3 px-6 rounded-xl border border-white/50 font-bold hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center gap-2 group/btn group-hover:border-white"
              >
                Get Support
                <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={faqs} />
    </>
  );
}
