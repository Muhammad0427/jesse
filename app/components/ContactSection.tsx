"use client";
import { useState } from "react";
import { CircleCheck, Clock, Mail, Phone, Send } from "lucide-react";
import { MESSAGE_LIMITS, sendMessage } from "@/lib/messages";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/site";

const SUBJECTS = ["Sales Inquiry", "Support Request", "Demo Request", "Partnership"];
const EMPTY = { name: "", email: "", organization: "", topic: "", message: "" };

const fieldClass =
  "w-full bg-gray-50 text-gray-700 placeholder:text-gray-400 border-2 border-gray-100 px-6 py-4 rounded-xl text-lg focus:outline-none focus:border-primary focus:bg-white transition-all duration-300";
const labelClass = "text-sm font-medium text-[#171D26] tracking-widest";
const cardClass =
  "bg-white border-2 border-gray-100 rounded-2xl px-3 py-4 flex items-center gap-6 shadow-xl shadow-blue-900/5";
const iconClass =
  "w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary flex-shrink-0";
const captionClass = "text-[11px] font-semibold text-[#67717E] uppercase tracking-widest";

interface Props {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle: string;
}

export default function ContactSection({ eyebrow, title, highlight, subtitle }: Props) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const bind = (key: keyof typeof EMPTY) => ({
    id: `contact-${key}`,
    value: form[key],
    maxLength: MESSAGE_LIMITS[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value })),
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setStatus("sending");
    try {
      await sendMessage({ ...form, role: "" });
      setForm(EMPTY);
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your message could not be sent.");
      setStatus("idle");
    }
  }

  return (
    <section id="message" className="section-padding bg-white scroll-mt-20">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1 bg-white border-2 border-gray-100 rounded-[2.5rem] md:p-10 p-4 shadow-2xl shadow-blue-900/5">
            {status === "sent" ? (
              <div
                role="status"
                className="h-full flex flex-col items-center justify-center text-center gap-4 py-16"
              >
                <CircleCheck className="text-primary" size={56} />
                <h2 className="text-3xl font-bold text-[#171D26] font-sans">Message sent</h2>
                <p className="text-[#67717E] font-medium">Thank you. Our team will get back to you soon.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-primary font-medium hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="flex flex-col gap-2">
                  {eyebrow && (
                    <p className="text-sm font-bold uppercase text-primary tracking-widest mb-1">{eyebrow}</p>
                  )}
                  <h2 className="text-3xl font-bold text-[#171D26] font-sans">
                    {title} {highlight && <span className="text-primary">{highlight}</span>}
                  </h2>
                  <p className="text-[#67717E] font-medium">{subtitle}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-3">
                    <label htmlFor="contact-name" className={labelClass}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="John Doe"
                      className={fieldClass}
                      {...bind("name")}
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label htmlFor="contact-email" className={labelClass}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="john@company.com"
                      className={fieldClass}
                      {...bind("email")}
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label htmlFor="contact-organization" className={labelClass}>
                      Company Name
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="organization"
                      placeholder="Your Company"
                      className={fieldClass}
                      {...bind("organization")}
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label htmlFor="contact-topic" className={labelClass}>
                      Subject
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                      className={fieldClass}
                    >
                      <option value="">Select a subject</option>
                      {SUBJECTS.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <label htmlFor="contact-message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us how we can help..."
                    className={`${fieldClass} resize-none`}
                    {...bind("message")}
                  />
                  <p className="text-sm text-[#67717E]">Please don&rsquo;t include patient information.</p>
                </div>
                {error && (
                  <p
                    role="alert"
                    className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl"
                  >
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="bg-primary hover:bg-[#3B82F6] text-white px-10 py-5 rounded-2xl font-bold transition-colors duration-300 shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                  {status === "sending" ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>

          <div className="lg:w-[450px] flex flex-col gap-8">
            <div className="flex flex-col gap-4 mb-2">
              <h2 className="text-3xl font-bold text-[#171D26] font-sans">Contact Information</h2>
              <p className="text-[#67717E] font-medium">Reach out through any of these channels.</p>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={`${cardClass} hover:border-primary transition-colors duration-300`}
              >
                <span className={iconClass}>
                  <Mail size={24} />
                </span>
                <span className="flex flex-col min-w-0">
                  <span className={captionClass}>Email</span>
                  <span className="text-[15px] font-medium text-[#171D26] truncate">{CONTACT_EMAIL}</span>
                </span>
              </a>
              <a
                href={CONTACT_PHONE_HREF}
                className={`${cardClass} hover:border-primary transition-colors duration-300`}
              >
                <span className={iconClass}>
                  <Phone size={24} />
                </span>
                <span className="flex flex-col">
                  <span className={captionClass}>Phone</span>
                  <span className="text-[15px] font-medium text-[#171D26]">{CONTACT_PHONE}</span>
                </span>
              </a>
              <div className={cardClass}>
                <span className={iconClass}>
                  <Clock size={24} />
                </span>
                <span className="flex flex-col">
                  <span className={captionClass}>Business Hours</span>
                  <span className="text-[15px] font-medium text-[#171D26]">
                    Mon – Fri: 9:00 AM – 6:00 PM EST
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
