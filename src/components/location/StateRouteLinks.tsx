import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routesForState } from "@/lib/routePages";

/*
 * Direct links from a state page to its route guides, right under the hero.
 * Example: searches like "ship a car from Florida to California" were landing
 * on the California state page; this sends both visitors and Google to the
 * dedicated /routes/florida-to-california guide with a clear anchor text.
 */
export default function StateRouteLinks({ stateSlug, stateName }: { stateSlug: string; stateName: string }) {
  const routes = routesForState(stateSlug);
  if (routes.length === 0) return null;

  return (
    <nav aria-label={`${stateName} route guides`} className="bg-white border-b border-navy-900/10">
      <div className="act-container py-5 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
        <p className="text-sm font-semibold text-navy-900 shrink-0">{stateName} route guides:</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {routes.map((r) => (
            <li key={r.slug}>
              <Link
                href={r.href}
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-navy-900 underline decoration-navy-900/25 underline-offset-4 hover:decoration-signal"
              >
                {r.from} to {r.to} car shipping
                <ArrowRight className="w-3.5 h-3.5 text-signal transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
