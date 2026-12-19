import React from "react";
import { routeInsights, drivingDays } from "@/data/route-insights";

/*
 * Route-specific detail block: real road miles, the highways and states the
 * carrier crosses, weather, seasonal demand, pickup/delivery tips at both
 * ends and the registration rules on arrival. Written per route so the page
 * says something no other route page says.
 */
export default function RouteInsights({ slug }: { slug: string }) {
  const r = routeInsights[slug];
  if (!r) return null;

  return (
    <section className="act-section bg-white border-b border-navy-900/10 font-sans" aria-labelledby={`${slug}-route-detail`}>
      <div className="max-w-[1100px] mx-auto px-4 md:px-8">
        <p className="act-eyebrow">The Route in Detail</p>
        <h2 id={`${slug}-route-detail`} className="act-h2 mb-4">
          Shipping a Car from {r.from} to {r.to}: Roads, Timing and What to Expect
        </h2>
        <p className="act-lead mb-8 max-w-3xl">{r.highways}</p>

        <div className="overflow-x-auto border border-navy-900/15 rounded-lg mb-3">
          <table className="w-full text-left text-sm min-w-[520px]">
            <caption className="sr-only">Road miles and driving days between major cities</caption>
            <thead className="bg-navy-900 text-navy-100 text-xs uppercase tracking-[0.12em]">
              <tr>
                <th scope="col" className="py-3 px-4 font-semibold">From</th>
                <th scope="col" className="py-3 px-4 font-semibold">To</th>
                <th scope="col" className="py-3 px-4 font-semibold">Road miles</th>
                <th scope="col" className="py-3 px-4 font-semibold">Days on the road</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-900/10 text-slate-700">
              {r.pairs.map((p) => (
                <tr key={`${p.from}-${p.to}`}>
                  <td className="py-3 px-4 font-semibold text-navy-900">{p.from}</td>
                  <td className="py-3 px-4">{p.to}</td>
                  <td className="py-3 px-4 tabular">{p.miles.toLocaleString("en-US")}</td>
                  <td className="py-3 px-4 tabular">about {drivingDays(p.miles)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-600 mb-10">
          Road miles are measured driving distances between city centers. A loaded car carrier covers roughly 500 miles a day under federal driving-hour limits; pickup scheduling and stops for other cars come on top of the days shown.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 border-t border-navy-900/15 pt-8">
          <div>
            <h3 className="text-lg font-bold text-navy-900 mb-2">Weather and road conditions</h3>
            <p className="text-slate-600 leading-relaxed">{r.road}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy-900 mb-2">When demand and prices peak</h3>
            <p className="text-slate-600 leading-relaxed">{r.season}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy-900 mb-2">{r.pickup.title}</h3>
            <p className="text-slate-600 leading-relaxed">{r.pickup.text}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy-900 mb-2">{r.delivery.title}</h3>
            <p className="text-slate-600 leading-relaxed">{r.delivery.text}</p>
          </div>
          <div className="md:col-span-2 bg-paper border border-navy-900/10 rounded-lg p-5">
            <h3 className="text-lg font-bold text-navy-900 mb-2">After your car arrives in {r.to}</h3>
            <p className="text-slate-600 leading-relaxed">{r.paperwork}</p>
            <p className="text-xs text-slate-500 mt-2">Rules can change; confirm the current requirements with the {r.to} DMV before your move.</p>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-bold text-navy-900 mb-4">{r.from} to {r.to} questions we hear often</h3>
          <div className="space-y-3">
            {r.faqs.map((f) => (
              <details key={f.question} className="border border-navy-900/15 rounded-lg p-4 group [&_summary::-webkit-details-marker]:hidden">
                <summary className="cursor-pointer font-semibold text-navy-900 flex justify-between gap-4">
                  {f.question}
                  <span aria-hidden="true" className="text-signal group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-slate-600 leading-relaxed mt-3">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
