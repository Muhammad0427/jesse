import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, FACEBOOK_URL, LINKEDIN_URL } from "@/lib/site";
import WhatsAppButton from "./WhatsAppButton";

const columns = [
  {
    heading: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/solution", label: "Solutions" },
      { href: "/pricing", label: "Pricing" },
      { href: "/login", label: "Login" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/for-hospital", label: "For Hospital" },
      { href: "/insurance-companies", label: "Insurance Companies" },
      { href: "/contact", label: "Contact Us" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL },
      { href: CONTACT_PHONE_HREF, label: CONTACT_PHONE },
    ],
  },
];

const socials = [
  {
    href: LINKEDIN_URL,
    label: "LinkedIn",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z",
  },
  {
    href: FACEBOOK_URL,
    label: "Facebook",
    path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14A28 28 0 0 0 14.64 2C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#111827] w-full">
      <div className="section-container">
        <div className="py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="inline-block mb-4">
              <Image src="/images/medreview24-logo-light.png" alt="MedReview24" width={211} height={44} />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-xs">
              MedReview24 is a technology company dedicated to revolutionising utilization management for
              hospitals and insurers.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-[#1E293B] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#2A3A4E] transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {columns.map((column) => (
            <div key={column.heading}>
              <h4 className="text-white font-bold text-sm mb-4">{column.heading}</h4>
              <ul className="space-y-2.5">
                {column.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="border-t border-[#1E293B] py-5 text-xs text-gray-400 leading-relaxed">
          <strong className="text-gray-300">Clinical decision support only.</strong> All outputs require
          independent review and final determination by a licensed clinical reviewer. Medreview24 does not
          make coverage determinations, issue denials, or replace the judgment of a qualified healthcare
          professional. MCG™ and Milliman Care Guidelines® are proprietary products, referenced by name only;
          their licensed content is not reproduced.
        </p>

        <div className="border-t border-[#1E293B] py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} MedReview24. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-xs text-gray-400 hover:text-gray-200 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-condition"
              className="text-xs text-gray-400 hover:text-gray-200 transition-colors"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </footer>
  );
}
