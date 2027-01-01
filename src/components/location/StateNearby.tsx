import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StateData } from "@/types/location";
import { getStateBySlug } from "@/data/states";
import { STATE_NEIGHBORS } from "@/data/states/neighbors";

const OCEAN_STATES = ["alaska", "hawaii"];

const interstateNumbers = (state: StateData): string[] =>
  state.majorInterstates.flatMap((i) => i.match(/I-\d+/g) ?? []);

/*
 * Links from each state page to its neighbours, and to the service pages and
 * guides that few other pages mention. Server-rendered, so Google sees them.
 */
export default function StateNearby({ state }: { state: StateData }) {
  const neighbors = (STATE_NEIGHBORS[state.slug] ?? []).map(getStateBySlug);
  if (neighbors.length === 0) return null;

  const own = interstateNumbers(state);
  const isOcean = OCEAN_STATES.includes(state.slug);
  const detail = (n: StateData) => {
    if (isOcean || OCEAN_STATES.includes(n.slug)) return "Connected by ocean freight";
    const shared = interstateNumbers(n).filter((i) => own.includes(i));
    return shared.length > 0
      ? `${shared.join(", ")} ${shared.length > 1 ? "run" : "runs"} through both states`
      : `Main hub: ${n.majorCities[0].name}`;
  };

  const more = [
    ...(["hawaii", "california", "washington", "oregon"].includes(state.slug)
      ? [{ href: "/services/hawaii-car-shipping", label: "Hawaii car shipping" }]
      : []),
    { href: "/services/military-car-shipping", label: "Military car shipping" },
    { href: "/services/snowbird-car-shipping", label: "Snowbird car shipping" },
    { href: "/services/college-student-car-shipping", label: "College student car shipping" },
    { href: "/services/terminal-to-terminal-shipping", label: "Terminal-to-terminal shipping" },
    { href: "/resources/how-car-shipping-quotes-work", label: "How car shipping quotes work" },
    ...(state.slug === "california"
      ? [{ href: "/resources/california-driving-laws", label: "California driving laws" }]
      : []),
  ];

  const linkClass =
    "font-semibold text-navy-900 underline decoration-navy-900/25 underline-offset-4 hover:decoration-signal";

  return (
    <section className="bg-white border-b border-navy-900/10 py-12 md:py-16">
      <div className="act-container">
        <h2 className="text-2xl md:text-3xl font-black text-navy-900 tracking-tight">
          {isOcean ? `Mainland states that ship to ${state.name}` : `Car shipping in states near ${state.name}`}
        </h2>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
          {neighbors.map((n) => (
            <li key={n.slug}>
              <Link href={`/locations/${n.slug}`} className={`${linkClass} group inline-flex items-center gap-1.5`}>
                {n.name} car shipping
                <ArrowRight className="w-3.5 h-3.5 text-signal transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <p className="mt-1 text-sm text-slate-600">{detail(n)}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-lg font-bold text-navy-900">Other services and guides</h3>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
          {more.map((m) => (
            <li key={m.href}>
              <Link href={m.href} className={`${linkClass} text-[15px]`}>{m.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
