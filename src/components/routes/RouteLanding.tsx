import React from "react";
import Link from "next/link";
import Footer from "@/components/ui/Footer";
import QuoteCalculator from "@/components/calculator/QuoteCalculator";
import SiteHeader from "@/components/layout/SiteHeader";
import RouteInsights from "@/components/routes/RouteInsights";
import { routeInsights } from "@/data/route-insights";

/*
 * Lean route page: hero with the quote form, then the route-specific detail
 * block (RouteInsights) and a few route-specific FAQs. No shared template
 * text, so each page says something no other route page says.
 */

const SITE = "https://www.americacartransport.com";

export interface RouteLandingProps {
  slug: string;
  eyebrow: string;
  h1: string;
  intro: string;
  distance: { value: string; note: string };
  transit: { value: string; note: string };
  open: { value: string; note: string; low: number; high: number };
  faqs: Array<{ question: string; answer: string }>;
  related: Array<{ href: string; label: string }>;
}

export default function RouteLanding(props: RouteLandingProps) {
  const { slug, eyebrow, h1, intro, distance, transit, open, faqs, related } = props;
  const r = routeInsights[slug];
  const url = `${SITE}/routes/${slug}`;
  const allFaqs = [...faqs, ...(r?.faqs ?? [])];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: h1,
        isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website`, name: "America Car Transport", url: SITE },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        serviceType: `${r.from} to ${r.to} Car Shipping`,
        name: `${r.from} to ${r.to} Auto Transport`,
        provider: { "@type": "MovingCompany", "@id": `${SITE}/#organization`, name: "America Car Transport", url: SITE, telephone: "(530) 725-5383" },
        areaServed: [{ "@type": "State", name: r.from }, { "@type": "State", name: r.to }],
        offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: String(open.low), highPrice: String(open.high) },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Routes", item: `${SITE}/routes` },
          { "@type": "ListItem", position: 3, name: `${r.from} to ${r.to}`, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: allFaqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      },
    ],
  };

  const stats = [
    { label: "Road Distance", ...distance },
    { label: "Transit Time", ...transit },
    { label: "Typical Open Rate", ...open },
  ];

  return (
    <main className="min-h-screen bg-paper font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader active="routes" />

      <section className="relative px-4 md:px-8 lg:px-24 pt-10 pb-16 bg-paper bg-grid-pattern border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
              <Link href="/" className="hover:text-navy-900">Home</Link>
              <span>/</span>
              <Link href="/routes" className="hover:text-navy-900">Routes</Link>
              <span>/</span>
              <span className="text-slate-900 font-bold">{r.from} to {r.to}</span>
            </nav>
            <p className="act-eyebrow !mb-5">{eyebrow}</p>
            <h1 className="text-4xl md:text-5xl lg:text-[3.6rem] leading-[1.1] font-black text-slate-900 tracking-tight mb-5">{h1}</h1>
            <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed max-w-xl mb-6">{intro}</p>
            <div className="grid grid-cols-3 gap-4 max-w-xl">
              {stats.map((s) => (
                <div key={s.label} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-xs text-slate-500 font-bold uppercase">{s.label}</div>
                  <div className="text-lg md:text-xl font-black text-slate-900">{s.value}</div>
                  <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">{s.note}</div>
                </div>
              ))}
            </div>
          </div>
          <div id="hero-quote" className="lg:col-span-5 flex justify-center lg:justify-end">
            <QuoteCalculator />
          </div>
        </div>
      </section>

      <RouteInsights slug={slug} />

      <section className="act-section bg-paper border-b border-navy-900/10">
        <div className="max-w-[1100px] mx-auto px-4 md:px-8">
          <h2 className="act-h2 mb-6">{r.from} to {r.to} Car Shipping: Cost and Timing</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.question} className="bg-white border border-navy-900/15 rounded-lg p-5">
                <h3 className="text-base md:text-lg font-bold text-navy-900 mb-2">{f.question}</h3>
                <p className="text-slate-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-navy-900/15 pt-8">
            <h2 className="text-lg font-bold text-navy-900 mb-3">Related pages</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {related.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[15px] font-medium text-navy-900 underline decoration-navy-900/25 underline-offset-4 hover:decoration-signal">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
