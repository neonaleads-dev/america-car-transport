import React from "react";
import RouteLanding from "@/components/routes/RouteLanding";

export const metadata = {
  title: "California to North Carolina Car Shipping | Cost 2026",
  description: "Ship a car from California to North Carolina: about $1,050–$1,700 on an open carrier, 5–8 days on I-40. Licensed carriers, no deposit. Free quote.",
  alternates: { canonical: "https://www.americacartransport.com/routes/california-to-north-carolina" },
  openGraph: {
    title: "California to North Carolina Car Shipping | Cost 2026",
    description: "Ship a car from California to North Carolina: about $1,050–$1,700 on an open carrier, 5–8 days on I-40. Licensed carriers, no deposit. Free quote.",
    url: "https://www.americacartransport.com/routes/california-to-north-carolina",
    siteName: "America Car Transport",
    type: "website",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "America Car Transport car shipping" }],
  },
};

export default function CaliforniaToNorthCarolinaRoutePage() {
  return (
    <RouteLanding
      slug="california-to-north-carolina"
      eyebrow="Coast to Coast on I-40 (2,400–2,900 Road Miles)"
      h1="California to North Carolina Car Shipping: Cost & Transit Time"
      intro="Door-to-door auto transport from Los Angeles, San Diego, the Bay Area and Sacramento to Charlotte, Raleigh-Durham, Greensboro, Fayetteville, Wilmington and Asheville. Licensed, insured carriers and no upfront deposit."
      distance={{ value: "2,400–2,900 mi", note: "Real road miles" }}
      transit={{ value: "5–8 Days", note: "After pickup" }}
      open={{ value: "$1,050–$1,700", note: "No deposit", low: 1050, high: 1700 }}
      faqs={FAQS}
      related={RELATED}
    />
  );
}

const FAQS = [
    { question: "How much does it cost to ship a car from California to North Carolina?", answer: "Most standard sedans cost about $1,050 to $1,700 on an open carrier for this 2,400 to 2,900-mile trip. Enclosed transport usually runs $1,600 to $2,500. SUVs and pickups cost a little more, and summer and short-notice pickups cost more than late winter and flexible dates. For a price on your exact ZIP codes, send the quote form on this page." },
    { question: "How long does it take to ship a car from California to North Carolina?", answer: "About 5 to 8 days once the car is picked up. Getting a driver assigned usually takes 1 to 5 days after you book, so plan on roughly one to two weeks from booking to delivery. Winter weather in Arizona and New Mexico can add a day." },
    { question: "Is open transport safe for a cross-country trip this long?", answer: "Yes. Most cars on this route travel on open carriers, the same trucks dealers use to move new cars. Enclosed transport is worth it for classic, exotic or high-value cars, or if you want the car protected from desert dust and road debris." },
];

const RELATED = [
    { href: "/routes/north-carolina-to-california", label: "North Carolina to California car shipping" },
    { href: "/locations/california", label: "California car shipping" },
    { href: "/locations/north-carolina", label: "North Carolina car shipping" },
    { href: "/services/military-car-shipping", label: "Military car shipping" },
];
