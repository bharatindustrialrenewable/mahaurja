import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products & Services | Mahaurja Renewables - Biomass Briquettes & Pellets",
  description: "Explore Mahaurja's premium biomass products: Sawdust Pellets, Groundnut Shell Briquettes, Mustard Husk Pellets, Agro-Waste Biofuels, and custom boiler conversion services.",
  keywords: [
    "Mahaurja products",
    "Mahaurja services",
    "biomass pellets suppliers",
    "industrial biomass briquettes",
    "high GCV pellets",
    "boiler fuel conversion",
    "sawdust pellets Mahaurja",
    "groundnut shell briquettes",
    "agro waste fuel"
  ],
  alternates: {
    canonical: "https://mahaurjarenewables.com/services",
  },
  openGraph: {
    title: "Biomass Products & Services | Mahaurja Renewables",
    description: "High calorific value biofuels and turnkey boiler solutions engineered by Mahaurja - Bharat Industrial & Renewables.",
    url: "https://mahaurjarenewables.com/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
