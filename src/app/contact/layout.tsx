import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Mahaurja | Bharat Industrial & Renewables - Get Quote & Samples",
  description: "Contact Mahaurja (Bharat Industrial & Renewables) for bulk biomass pellet inquiries, price quotes, free sample testing, and industrial thermal energy consultancy.",
  keywords: [
    "Contact Mahaurja",
    "Mahaurja phone number",
    "Mahaurja email",
    "Mahaurja office address",
    "biomass pellets quote",
    "buy biomass briquettes India",
    "Mahaurja customer support"
  ],
  alternates: {
    canonical: "https://mahaurjarenewables.com/contact",
  },
  openGraph: {
    title: "Contact Mahaurja | Bharat Industrial & Renewables",
    description: "Get in touch with Mahaurja for quotes, boiler fuel audits, and reliable biomass supply.",
    url: "https://mahaurjarenewables.com/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
