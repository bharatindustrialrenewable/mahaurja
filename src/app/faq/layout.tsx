import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Mahaurja Renewables",
  description: "Find answers to frequently asked questions about Mahaurja biomass pellets, GCV ratings, boiler conversion, bulk shipping, and green energy savings.",
  keywords: [
    "Mahaurja FAQ",
    "biomass pellets questions",
    "biomass vs coal cost",
    "GCV of biomass pellets",
    "Mahaurja delivery",
    "boiler compatibility with pellets"
  ],
  alternates: {
    canonical: "https://mahaurjarenewables.com/faq",
  },
  openGraph: {
    title: "Mahaurja FAQ - Biomass Pellets & Clean Energy Answers",
    description: "Common questions about biomass fuel, boiler compatibility, and cost savings with Mahaurja.",
    url: "https://mahaurjarenewables.com/faq",
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
