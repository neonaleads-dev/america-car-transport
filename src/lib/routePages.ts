// Route guide pages that exist under /routes/<from>-to-<to>.
// Keep in sync with src/app/(en)/routes/*.
export const ROUTE_PAGE_SLUGS = [
  "california-to-florida",
  "california-to-illinois",
  "california-to-north-carolina",
  "california-to-new-york",
  "california-to-texas",
  "california-to-washington",
  "florida-to-california",
  "florida-to-illinois",
  "florida-to-new-jersey",
  "florida-to-new-york",
  "georgia-to-new-york",
  "illinois-to-florida",
  "new-york-to-california",
  "new-york-to-florida",
  "north-carolina-to-california",
  "texas-to-california",
  "texas-to-florida",
  "texas-to-new-york",
  "wisconsin-to-florida",
] as const;

const titleCase = (slug: string) =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

export type RoutePage = { slug: string; href: string; from: string; to: string; fromSlug: string; toSlug: string };

export const ROUTE_PAGES: RoutePage[] = ROUTE_PAGE_SLUGS.map((slug) => {
  const [fromSlug, toSlug] = slug.split("-to-");
  return { slug, href: `/routes/${slug}`, from: titleCase(fromSlug), to: titleCase(toSlug), fromSlug, toSlug };
});

/** Route pages that start or end in the given state, routes INTO the state first. */
export function routesForState(stateSlug: string): RoutePage[] {
  const into = ROUTE_PAGES.filter((r) => r.toSlug === stateSlug);
  const out = ROUTE_PAGES.filter((r) => r.fromSlug === stateSlug);
  return [...into, ...out];
}
