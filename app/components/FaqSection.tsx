import { ChevronDown } from "lucide-react";

export default function FaqSection({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase text-primary mb-3">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] leading-tight">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="max-w-4xl mx-auto flex flex-col gap-4">
          {items.map((item, i) => (
            <details
              key={item.question}
              name="faq"
              open={i === 0}
              className="group border-2 rounded-2xl transition-colors duration-300 border-gray-100 bg-white open:border-primary open:bg-blue-50/20"
            >
              <summary className="flex items-center justify-between gap-4 p-4 md:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="text-lg font-semibold text-black group-hover:text-primary group-open:text-primary transition-colors">
                  {item.question}
                </span>
                <span className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors bg-gray-50 text-gray-400 group-hover:bg-primary group-hover:text-white group-open:bg-primary group-open:text-white">
                  <ChevronDown size={18} className="group-open:rotate-180 transition-transform" />
                </span>
              </summary>
              <p className="px-6 pb-6 md:px-8 md:pb-8 text-gray-500 font-medium leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
