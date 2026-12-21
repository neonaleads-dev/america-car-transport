import React from "react";
import RouteLanding from "@/components/routes/RouteLanding";

export const metadata = {
  title: "North Carolina to California Car Shipping | Cost 2026",
  description: "Ship a car from North Carolina to California: about $1,050–$1,700 on an open carrier, 5–8 days door to door. Licensed carriers, no deposit. Free quote.",
  alternates: { canonical: "https://www.americacartransport.com/routes/north-carolina-to-california" },
  openGraph: {
    title: "North Carolina to California Car Shipping | Cost 2026",
    description: "Ship a car from North Carolina to California: about $1,050–$1,700 on an open carrier, 5–8 days door to door. Licensed carriers, no deposit. Free quote.",
    url: "https://www.americacartransport.com/routes/north-carolina-to-california",
    siteName: "America Car Transport",
    type: "website",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "America Car Transport car shipping" }],
  },
};

export default function NorthCarolinaToCaliforniaRoutePage() {
  return (
    <RouteLanding
      slug="north-carolina-to-california"
      eyebrow="Westbound on I-40 (2,400–2,900 Road Miles)"
      h1="North Carolina to California Car Shipping: Cost & Transit Time"
      intro="Door-to-door auto transport from Charlotte, Raleigh, Greensboro, Fayetteville, Wilmington and Asheville to Los Angeles, San Diego, the Bay Area and Sacramento. Licensed, insured carriers and no upfront deposit."
      distance={{ value: "2,400–2,900 mi", note: "Real road miles" }}
      transit={{ value: "5–8 Days", note: "After pickup" }}
      open={{ value: "$1,050–$1,700", note: "No deposit", low: 1050, high: 1700 }}
      faqs={FAQS}
      related={RELATED}
    />
  );
}

const FAQS = [
    { question: "How much does it cost to ship a car from North Carolina to California?", answer: "Most standard sedans cost about $1,050 to $1,700 on an open carrier. Enclosed transport usually runs $1,600 to $2,500. Charlotte to Los Angeles is at the lower end of that range, and Raleigh or Wilmington to the Bay Area or Sacramento at the higher end. Send the quote form on this page for a price on your exact ZIP codes." },
    { question: "How long does it take to ship a car from North Carolina to California?", answer: "About 5 to 8 days once the car is picked up, plus 1 to 5 days to get a driver assigned after you book. Deliveries to Southern California are usually a day faster than deliveries to the Bay Area or Sacramento." },
    { question: "Can I ship my car from Fort Bragg or Camp Lejeune to a California base?", answer: "Yes. We ship many cars for military moves to Camp Pendleton, Twentynine Palms, Edwards and the San Diego bases. Give us your report date when you book so the pickup and delivery fit your orders." },
];

const RELATED = [
    { href: "/routes/california-to-north-carolina", label: "California to North Carolina car shipping" },
    { href: "/locations/north-carolina", label: "North Carolina car shipping" },
    { href: "/locations/california", label: "California car shipping" },
    { href: "/services/military-car-shipping", label: "Military car shipping" },
];
