import React from "react";
import { StateData } from "@/types/location";
import Link from "next/link";
import { HelpCircle, ChevronDown } from "lucide-react";
import { ROUTE_PAGES } from "@/lib/routePages";

// Phrases in FAQ answers that name another page. The answer text stays exactly
// the same (it is also used in the FAQ schema); we only turn the phrase into a link.
const PAGE_PHRASES: { pattern: string; href: string }[] = [
  ...ROUTE_PAGES.map((r) => ({ pattern: `${r.from} to ${r.to} route page`, href: r.href })),
  { pattern: "How to Avoid Car Shipping Scams", href: "/resources/how-to-avoid-car-shipping-scams" },
];
// Phrases are plain words and spaces, so they are safe to join into one pattern.
const PHRASE_RE = new RegExp(`(${PAGE_PHRASES.map((p) => p.pattern).join("|")})`, "gi");

function withPageLinks(text: string) {
  return text.split(PHRASE_RE).map((part, i) => {
    const hit = PAGE_PHRASES.find((p) => p.pattern.toLowerCase() === part.toLowerCase());
    return hit ? (
      <Link key={i} href={hit.href} className="font-semibold text-navy-900 underline decoration-signal decoration-2 underline-offset-2">
        {part}
      </Link>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    );
  });
}

interface StateFAQProps {
  state: StateData;
}

export default function StateFAQ({ state }: StateFAQProps) {
  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200 font-sans">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="act-eyebrow !mb-3">Frequently Asked Questions</p>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
            {state.name} Auto Transport FAQs
          </h2>
          <p className="text-sm md:text-base text-slate-600 font-medium mt-2">
            Answers to common questions about shipping a vehicle to or from {state.name}.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {state.faqs.map((faq, idx) => (
            <details 
              key={idx} 
              className="bg-white rounded-2xl border border-slate-200 p-5 group shadow-sm [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-center justify-between font-extrabold text-slate-900 text-base cursor-pointer">
                <span>{faq.question}</span>
                <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform shrink-0 ml-2" />
              </summary>
              <p className="text-sm text-slate-600 leading-relaxed font-medium mt-3 pt-3 border-t border-slate-100">
                {withPageLinks(faq.answer)}
              </p>
            </details>
          ))}
        </div>

        <div className="text-center mt-10">
          <a 
            href="/faq" 
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-3 rounded-xl text-sm transition-all shadow-sm hover:shadow-md"
          >
            View Full {state.name} Auto Transport FAQ Hub →
          </a>
        </div>

      </div>
    </section>
  );
}
