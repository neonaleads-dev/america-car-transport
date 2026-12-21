import HomeClient from "./page.client";

export const metadata = {
  title: "America Car Transport | Nationwide Car Shipping & Auto Transport",
  description: "Ship your car between any two U.S. states. Free quote in 30 seconds from a licensed, insured carrier network. Door-to-door pickup, no upfront deposit.",
  alternates: {
    canonical: "https://www.americacartransport.com",
    languages: {
      "en-US": "https://www.americacartransport.com",
      "es-US": "https://www.americacartransport.com/es",
    },
  },
};

export default function Home() {
  return <HomeClient />;
}
