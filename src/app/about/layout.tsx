import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Mahaurja | Bharat Industrial & Renewables - Clean Energy Leaders",
  description: "Learn about Mahaurja (Bharat Industrial & Renewables), our mission, vision, state-of-the-art biomass processing plants, and leadership in zero-carbon industrial biofuels.",
  keywords: [
    "About Mahaurja",
    "Mahaurja company profile",
    "Bharat Industrial & Renewables about",
    "Mahaurja leadership",
    "Mahaurja biomass plants",
    "renewable energy mission India"
  ],
  alternates: {
    canonical: "https://mahaurjarenewables.com/about",
  },
  openGraph: {
    title: "About Mahaurja | Bharat Industrial & Renewables",
    description: "Learn about Mahaurja, our journey, manufacturing capacity, and dedication to sustainable green energy across India.",
    url: "https://mahaurjarenewables.com/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
