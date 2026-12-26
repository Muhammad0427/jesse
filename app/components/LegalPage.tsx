import type { LegalSection } from "@/lib/legal";

export default function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-8">{title}</h1>
      {sections.map((section) => (
        <section key={section.heading} className="mb-8">
          {section.heading && <h2 className="text-xl font-semibold text-slate-800 mb-3">{section.heading}</h2>}
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-slate-600 leading-relaxed mb-3">{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
