import { MetadataRoute } from "next";
import { getAllStateSlugs } from "@/data/states";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.americacartransport.com";

  // Core Static Top-Level Pages (High Sitelink Candidates)
  const staticPages = [
    {
      url: `${baseUrl}`,
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/tools/car-shipping-cost-calculator`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/locations`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/routes`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/resources`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/licensing-insurance`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reviews`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    // Spanish Subpaths
    {
      url: `${baseUrl}/es`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/calculadora`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/servicios`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/transporte-de-autos-estados-unidos`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/cuanto-cuesta-enviar-un-carro`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/transporte-de-carros-texas`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/transporte-de-carros-california`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/transporte-de-carros-florida`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/transporte-de-carros-nueva-york`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/estafas-de-transporte-de-autos`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/es/transporte-de-carros-entre-estados`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
  ];

  // Specific Service Category Pages (Clean 200 OK Routes Only)
  const servicePages = [
    "open-auto-transport",
    "enclosed-auto-transport",
    "door-to-door-transport",
    "expedited-auto-transport",
    "terminal-to-terminal-shipping",
    "hawaii-car-shipping",
    "classic-and-exotic-car-transport",
    "military-car-shipping",
    "snowbird-car-shipping",
    "college-student-car-shipping",
    "dealer-and-auction-transport",
    "corporate-relocation-transport",
  ].map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  // Vehicle Category Pages
  const vehiclePages = [
    "motorcycle",
    "suv-and-truck",
    "non-running",
  ].map((slug) => ({
    url: `${baseUrl}/ship-a-car/${slug}`,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  // State Landing Pages (All 50 US States)
  const stateSlugs = getAllStateSlugs();
  const statePages = stateSlugs.map((slug) => ({
    url: `${baseUrl}/locations/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Interstate Route Landing Pages (all route folders under src/app/(en)/routes)
  const routePages = [
    "california-to-florida",
    "california-to-illinois",
    "california-to-new-york",
    "california-to-texas",
    "florida-to-california",
    "florida-to-illinois",
    "florida-to-new-jersey",
    "florida-to-new-york",
    "new-york-to-california",
    "new-york-to-florida",
    "texas-to-california",
    "california-to-washington",
    "georgia-to-new-york",
    "illinois-to-florida",
    "texas-to-florida",
    "texas-to-new-york",
    "california-to-north-carolina",
    "north-carolina-to-california",
    "wisconsin-to-florida",
  ].map((slug) => ({
    url: `${baseUrl}/routes/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Standalone Resource Guides
  const resourcePages = [
    "california-driving-laws",
    "how-to-avoid-car-shipping-scams",
    "car-shipping-rates-by-state",
    "ship-car-vs-driving-cost",
    "how-car-shipping-quotes-work",
    "snowbird-car-shipping-report",
  ].map((slug) => ({
    url: `${baseUrl}/resources/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // When each page last changed, so search engines know what to recrawl. Only use
  // real dates: Google ignores lastmod once it stops matching the pages.
  const SITE_WIDE_UPDATE = "2026-11-24";
  const STATE_PAGES_UPDATE = "2027-01-01";
  const PAGE_UPDATES: Record<string, string> = {
    "": "2026-12-21",
    "/es": "2026-12-22",
    "/es/calculadora": "2027-01-01",
    "/es/cuanto-cuesta-enviar-un-carro": "2026-12-21",
    "/es/transporte-de-autos-estados-unidos": "2026-12-22",
    "/es/transporte-de-carros-entre-estados": "2026-12-21",
    "/privacy-policy": "2026-12-24",
    "/routes": "2026-12-21",
    "/routes/california-to-florida": "2026-12-19",
    "/routes/california-to-illinois": "2026-12-19",
    "/routes/california-to-new-york": "2026-12-19",
    "/routes/california-to-north-carolina": "2026-12-21",
    "/routes/california-to-texas": "2026-12-19",
    "/routes/florida-to-california": "2026-12-21",
    "/routes/florida-to-illinois": "2026-12-19",
    "/routes/florida-to-new-york": "2026-12-19",
    "/routes/new-york-to-california": "2026-12-19",
    "/routes/new-york-to-florida": "2026-12-19",
    "/routes/north-carolina-to-california": "2026-12-21",
    "/routes/texas-to-california": "2026-12-19",
    "/routes/wisconsin-to-florida": "2026-12-21",
    "/tools/car-shipping-cost-calculator": "2027-01-01",
  };
  const lastModifiedFor = (url: string) => {
    const path = url.slice(baseUrl.length);
    const date = PAGE_UPDATES[path]
      ?? (path.startsWith("/locations/") ? STATE_PAGES_UPDATE
        : SITE_WIDE_UPDATE);
    return new Date(date);
  };

  return [
    ...staticPages,
    ...servicePages,
    ...vehiclePages,
    ...statePages,
    ...routePages,
    ...resourcePages,
  ].map((entry) => ({ ...entry, lastModified: lastModifiedFor(entry.url) }));
}
