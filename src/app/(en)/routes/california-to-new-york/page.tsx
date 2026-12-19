import React from "react";
import Metadata from "next";
import Link from "next/link";
import Footer from "@/components/ui/Footer";
import RouteGuideContent from "@/components/routes/RouteGuideContent";
import { routeGuides, GENERIC_ROUTE_FAQ } from "@/data/route-guides";
import QuoteCalculator from "@/components/calculator/QuoteCalculator";
import AnimatedSection, { AnimatedCard } from "@/components/ui/AnimatedSection";
import { ShieldCheck, Award, Clock, DollarSign, ArrowRight, ArrowLeftRight, CheckCircle2, Phone, HelpCircle, MapPin, Truck, ChevronDown, Lock } from "lucide-react";

import SiteHeader from "@/components/layout/SiteHeader";
import RouteInsights from "@/components/routes/RouteInsights";
export const metadata = {
  title: "California to New York Car Shipping | Cost & Transit",
  description: "Ship a car from California to New York — real 2026 pricing, transit times, and FAQs. Zero upfront deposit, licensed and bonded. Get an instant quote.",
  alternates: {
    canonical: "https://www.americacartransport.com/routes/california-to-new-york",
  },
};

const BASE_FAQS = [
  {
    question: "How much does it cost to ship a car from California to New York?",
    answer: "Shipping a car from California to New York typically costs $1,150 to $1,700 on an open carrier for a sedan. Los Angeles to New York City is about 2,800 road miles and San Francisco about 2,900. An enclosed trailer, which keeps winter road salt off the car on the last part of the trip, runs about $1,650 to $2,400."
  },
  {
    question: "How long does it take to ship a car from California to New York?",
    answer: "Plan on 5 to 7 days once the car is loaded. Eastbound winter trips can take a day longer when snow closes I-80 over Donner Pass or in Wyoming and the carrier switches to the southern I-40 route."
  },
  {
    question: "Is it cheaper to drive or ship from California to New York?",
    answer: "Usually yes. Driving 2,800 miles from California to New York takes 5 or more days and means fuel, 4 to 5 hotel nights, meals, tolls on the New Jersey and New York approaches, and the wear on your car. That typically adds up to more than $1,500 before you count missed workdays."
  },
  {
    question: "Do I need to pay anything before my car is loaded onto the truck?",
    answer: "No. America Car Transport operates under a strict Zero Upfront Deposit policy. You only pay after your vehicle is dispatched and assigned with a verified driver."
  }
];

// Generic, name-swapped questions are left out here; the route detail block
// below carries this route's own questions.
const FAQS = [
  ...BASE_FAQS.filter((f) => !f.question.startsWith("Do I need to pay anything")),
  ...routeGuides["california-to-new-york"].faqs.filter((f) => !GENERIC_ROUTE_FAQ.test(f.question)),
];

export default function CaliforniaToNewYorkRoutePage() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.americacartransport.com/routes/california-to-new-york#webpage",
        "url": "https://www.americacartransport.com/routes/california-to-new-york",
        "name": "California to New York Car Shipping | Cost & Transit Time",
        "description": "Coast-to-coast vehicle transport from California to New York. Real 2026 carrier pricing, 5-7 day transit, zero deposit.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://www.americacartransport.com/#website",
          "name": "America Car Transport",
          "url": "https://www.americacartransport.com"
        }
      },
      {
        "@type": "Service",
        "@id": "https://www.americacartransport.com/routes/california-to-new-york#service",
        "serviceType": "California to New York Car Shipping",
        "name": "California to New York Car Shipping Service",
        "provider": {
          "@type": "MovingCompany",
          "@id": "https://www.americacartransport.com/#organization",
          "name": "America Car Transport",
          "url": "https://www.americacartransport.com",
          "telephone": "(530) 725-5383",
          "identifier": [
            { "@type": "PropertyValue", "propertyID": "USDOT", "value": "3849102" },
            { "@type": "PropertyValue", "propertyID": "MC", "value": "1098472" }
          ]
        },
        "areaServed": [
          { "@type": "State", "name": "California" },
          { "@type": "State", "name": "New York" }
        ],
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "USD",
          "lowPrice": "1150",
          "highPrice": "1700"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.americacartransport.com/routes/california-to-new-york#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.americacartransport.com" },
          { "@type": "ListItem", "position": 2, "name": "Routes", "item": "https://www.americacartransport.com/routes" },
          { "@type": "ListItem", "position": 3, "name": "California to New York", "item": "https://www.americacartransport.com/routes/california-to-new-york" }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.americacartransport.com/routes/california-to-new-york#faq",
        "mainEntity": FAQS.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans">
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      {/* Header Navigation */}
      <SiteHeader active="routes" />

      {/* Hero Section */}
      <section className="relative px-4 md:px-8 lg:px-24 pt-10 pb-16 bg-paper bg-grid-pattern border-b border-slate-200 overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <AnimatedSection direction="up" className="lg:col-span-7">
            <p className="act-eyebrow !mb-5">Flagship Coast-to-Coast Highway Route (~2,800 Miles)</p>

            <h1 className="text-4xl md:text-5xl lg:text-[3.8rem] leading-[1.1] font-black text-slate-900 tracking-tight mb-5">
              California to New York Car Shipping: Cost &amp; Transit Guide
            </h1>

            <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed max-w-xl mb-6">
              Moving east from Los Angeles, the Bay Area or San Diego? Your car crosses the country on I-80 or I-40 and arrives in New York City, Long Island or upstate New York, about 2,800 road miles from Los Angeles. Real 2026 prices below, with $0 deposit.
            </p>

            {/* Reverse Direction Link */}
            <div className="mb-8">
              <Link href="/routes/new-york-to-california" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-xl text-xs md:text-sm font-extrabold text-blue-700 hover:bg-blue-50 transition-colors shadow-sm">
                <ArrowLeftRight className="w-4 h-4 text-blue-600" />
                Shipping the reverse direction? See New York to California Car Shipping ➔
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 max-w-xl">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-xs text-slate-500 font-bold uppercase">Avg. Distance</div>
                <div className="text-xl font-black text-slate-900">~2,800 mi</div>
                <div className="text-[11px] text-blue-600 font-semibold mt-0.5">I-80 / I-40 Highway</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-xs text-slate-500 font-bold uppercase">Transit Time</div>
                <div className="text-xl font-black text-slate-900">5 – 7 Days</div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">Direct Cross-Country</div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="text-xs text-slate-500 font-bold uppercase">Open Rate</div>
                <div className="text-xl font-black text-blue-600">$1,150 – $1,700</div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">$0 Upfront Deposit</div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Quote Calculator Widget */}
          <AnimatedSection direction="up" delay={0.2} className="lg:col-span-5 flex justify-center lg:justify-end">
            <QuoteCalculator />
          </AnimatedSection>

        </div>
      </section>

      {/* Route-specific detail (unique to this route) */}
      <RouteInsights slug="california-to-new-york" />

      {/* City-Pair Pricing Table */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          
          <AnimatedSection direction="up">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <p className="act-eyebrow !mb-3">Real 2026 Carrier Benchmark Pricing</p>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                California to New York Car Shipping Rates by City Pair
              </h2>
              <p className="text-base text-slate-600 font-medium mt-2">
                Sample estimates for standard sedans and small SUVs on open car carriers.
              </p>
            </div>
          </AnimatedSection>

          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm mb-8">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                  <th className="py-4 px-6">Origin (California)</th>
                  <th className="py-4 px-6">Destination (New York)</th>
                  <th className="py-4 px-6">Distance</th>
                  <th className="py-4 px-6">Est. Open Rate</th>
                  <th className="py-4 px-6">Est. Transit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm font-semibold text-slate-800">
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" /> Los Angeles, CA
                  </td>
                  <td className="py-4 px-6">New York City, NY</td>
                  <td className="py-4 px-6 text-slate-500 font-medium">~2,789 miles</td>
                  <td className="py-4 px-6 font-bold text-emerald-700">$1,150 – $1,650</td>
                  <td className="py-4 px-6 text-slate-600">5 – 7 Days</td>
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" /> San Francisco, CA
                  </td>
                  <td className="py-4 px-6">New York City, NY</td>
                  <td className="py-4 px-6 text-slate-500 font-medium">~2,900 miles</td>
                  <td className="py-4 px-6 font-bold text-emerald-700">$1,200 – $1,700</td>
                  <td className="py-4 px-6 text-slate-600">5 – 7 Days</td>
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" /> San Diego, CA
                  </td>
                  <td className="py-4 px-6">Albany, NY</td>
                  <td className="py-4 px-6 text-slate-500 font-medium">~2,850 miles</td>
                  <td className="py-4 px-6 font-bold text-emerald-700">$1,180 – $1,680</td>
                  <td className="py-4 px-6 text-slate-600">5 – 7 Days</td>
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" /> Sacramento, CA
                  </td>
                  <td className="py-4 px-6">Rochester, NY</td>
                  <td className="py-4 px-6 text-slate-500 font-medium">~2,750 miles</td>
                  <td className="py-4 px-6 font-bold text-emerald-700">$1,150 – $1,650</td>
                  <td className="py-4 px-6 text-slate-600">5 – 7 Days</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl text-xs md:text-sm text-slate-700 leading-relaxed font-medium">
            <strong>Enclosed Transport Note:</strong> Shipping a classic, exotic, or luxury sports car from California to New York? Enclosed carriers feature hard-sided weather protection and hydraulic liftgates, running 30–50% above open rates. See our <Link href="/services/enclosed-auto-transport" className="text-blue-700 font-bold underline">Enclosed Auto Transport Service</Link>.
          </div>

        </div>
      </section>

      {/* Trust & E-E-A-T Section */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <ShieldCheck className="w-8 h-8 text-blue-600 mb-3" />
              <h3 className="font-extrabold text-slate-900 text-lg mb-2">FMCSA Licensed Broker</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Bonded and insured property broker. Verify our credentials anytime on the federal SAFER portal.
              </p>
              <Link href="/licensing-insurance" className="text-xs font-bold text-blue-600 hover:underline mt-3 inline-block">
                View Licensing Details ➔
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <Lock className="w-8 h-8 text-emerald-600 mb-3" />
              <h3 className="font-extrabold text-slate-900 text-lg mb-2">$0 Upfront Deposit</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                We never charge upfront fees. You only pay after your vehicle is matched and scheduled with a verified carrier.
              </p>
              <Link href="/resources/how-to-avoid-car-shipping-scams" className="text-xs font-bold text-blue-600 hover:underline mt-3 inline-block">
                Read Scam Prevention Guide ➔
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <Award className="w-8 h-8 text-amber-500 mb-3" />
              <h3 className="font-extrabold text-slate-900 text-lg mb-2">5.0 ★ Customer Rating</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Over 1,000+ verified customer reviews across Google &amp; BBB. Read real delivery feedback on the CA ➔ NY route.
              </p>
              <Link href="/reviews" className="text-xs font-bold text-blue-600 hover:underline mt-3 inline-block">
                Read Customer Reviews ➔
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="act-eyebrow !mb-3">Route Questions &amp; Answers</p>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
              California to New York Shipping FAQs
            </h2>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            {FAQS.map((faq, idx) => (
              <details key={idx} className="bg-slate-50 rounded-2xl border border-slate-200 p-5 group shadow-sm [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between font-extrabold text-slate-900 text-base cursor-pointer">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform shrink-0 ml-2" />
                </summary>
                <p className="text-sm text-slate-600 leading-relaxed font-medium mt-3 pt-3 border-t border-slate-200/80">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* Global Footer */}
      <RouteGuideContent guide={routeGuides["california-to-new-york"]} compact />

      <Footer />
    </main>
  );
}
