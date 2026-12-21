import React from "react";
import RouteLanding from "@/components/routes/RouteLanding";

export const metadata = {
  title: "Wisconsin to Florida Car Shipping | Cost & Transit 2026",
  description: "Ship a car from Wisconsin to Florida: about $700–$1,150 on an open carrier, 3–5 days door to door. Snowbird season tips, no deposit. Free quote in 30 seconds.",
  alternates: { canonical: "https://www.americacartransport.com/routes/wisconsin-to-florida" },
  openGraph: {
    title: "Wisconsin to Florida Car Shipping | Cost & Transit 2026",
    description: "Ship a car from Wisconsin to Florida: about $700–$1,150 on an open carrier, 3–5 days door to door. Snowbird season tips, no deposit. Free quote in 30 seconds.",
    url: "https://www.americacartransport.com/routes/wisconsin-to-florida",
    siteName: "America Car Transport",
    type: "website",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "America Car Transport car shipping" }],
  },
};

export default function WisconsinToFloridaRoutePage() {
  return (
    <RouteLanding
      slug="wisconsin-to-florida"
      eyebrow="Snowbird Route (1,200–1,460 Road Miles)"
      h1="Wisconsin to Florida Car Shipping: Cost & Transit Time"
      intro="Door-to-door auto transport from Milwaukee, Madison, Green Bay, Appleton and the rest of Wisconsin to Orlando, Tampa, Sarasota, Fort Myers, Naples, Miami and The Villages. Licensed, insured carriers and no upfront deposit."
      distance={{ value: "1,200–1,460 mi", note: "Real road miles" }}
      transit={{ value: "3–5 Days", note: "After pickup" }}
      open={{ value: "$700–$1,150", note: "No deposit", low: 700, high: 1150 }}
      faqs={FAQS}
      related={RELATED}
    />
  );
}

const FAQS = [
    { question: "How much does it cost to ship a car from Wisconsin to Florida?", answer: "Most standard sedans cost about $700 to $1,150 on an open carrier for this 1,200 to 1,460-mile trip. Enclosed transport usually runs $1,050 to $1,650. Prices are highest from October through December, when snowbirds head south. Send the quote form on this page for a price on your exact ZIP codes." },
    { question: "How long does it take to ship a car from Wisconsin to Florida?", answer: "About 3 to 5 days once the car is picked up. In snowbird season, getting a driver assigned can take a few extra days, so book two to three weeks ahead if you want the car in Florida by a set date." },
    { question: "Is it cheaper to ship my car or drive it to Florida?", answer: "Driving 1,200 to 1,460 miles takes two to three days, with gas, one or two hotel nights and meals, plus wear on the car. Many Wisconsin snowbirds fly and ship the car instead, especially when the trip falls in early winter weather." },
];

const RELATED = [
    { href: "/locations/wisconsin", label: "Wisconsin car shipping" },
    { href: "/locations/florida", label: "Florida car shipping" },
    { href: "/services/snowbird-car-shipping", label: "Snowbird car shipping" },
    { href: "/routes/illinois-to-florida", label: "Illinois to Florida car shipping" },
];
