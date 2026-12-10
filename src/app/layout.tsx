import type { Metadata, Viewport } from "next";
import { Inter, Mukta, Noto_Sans_Devanagari, Playfair_Display } from "next/font/google";
import "./globals.css";
import { TranslationProvider } from "@/hooks/useTranslation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mukta = Mukta({ weight: ["400", "500", "600", "700"], subsets: ["latin", "devanagari"], variable: "--font-mukta" });
const notoSans = Noto_Sans_Devanagari({ weight: ["400", "600", "700", "800"], subsets: ["devanagari"], variable: "--font-noto-sans" });
const playfair = Playfair_Display({ weight: ["400", "600", "700", "900"], subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  metadataBase: new URL("https://mahaurjarenewables.com"),
  title: {
    default: "Mahaurja | Bharat Industrial & Renewables - Biomass Briquettes & Pellets",
    template: "%s | Mahaurja Renewables",
  },
  description: "Mahaurja (Bharat Industrial & Renewables) is a leading green energy company specializing in custom biomass pellets, briquettes, and industrial biofuels. Zero-carbon thermal energy solutions replacing fossil fuels.",
  keywords: [
    "Mahaurja",
    "Mahaurja Renewables",
    "mahaurjarenewables.com",
    "Mahaurja biomass",
    "Mahaurja industries",
    "Bharat Industrial & Renewables",
    "Bharat Industrial and Renewables",
    "biomass pellets India",
    "biomass briquettes",
    "biofuel manufacturers",
    "green thermal power",
    "clean energy solutions",
    "industrial biomass suppliers",
    "renewable energy company",
    "agri waste briquettes",
    "sawdust pellets",
    "groundnut shell pellets",
    "mustard husk pellets",
    "boiler fuel alternatives"
  ],
  authors: [{ name: "Mahaurja - Bharat Industrial & Renewables" }],
  creator: "Mahaurja",
  publisher: "Mahaurja",
  category: "Renewable Energy & Industrial Fuel",
  alternates: {
    canonical: "https://mahaurjarenewables.com",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://mahaurjarenewables.com",
    siteName: "Mahaurja - Bharat Industrial & Renewables",
    title: "Mahaurja | Bharat Industrial & Renewables - High GCV Biomass Pellets",
    description: "Mahaurja provides custom-engineered biomass pellets and green thermal energy replacing fossil fuels 24/7 across India.",
    images: [
      {
        url: "/assets/images/about.png",
        width: 1200,
        height: 630,
        alt: "Mahaurja Clean Energy and Biomass Pellets",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahaurja | Bharat Industrial & Renewables",
    description: "Custom-Engineered Biomass Pellets replacing fossil fuels 24/7 with clean energy.",
    images: ["/assets/images/about.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

import { Splash } from "@/components/Splash";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="google-search-console-verification" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://mahaurjarenewables.com/#organization",
                  "name": "Mahaurja - Bharat Industrial & Renewables",
                  "alternateName": [
                    "Mahaurja",
                    "Mahaurja Renewables",
                    "Mahaurja Industries",
                    "Bharat Industrial & Renewables",
                    "Mahaurja Biomass"
                  ],
                  "url": "https://mahaurjarenewables.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://mahaurjarenewables.com/icon-512.png",
                    "width": "512",
                    "height": "512"
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+91 93297 32549",
                    "contactType": "Customer Service",
                    "areaServed": "IN",
                    "availableLanguage": ["English", "Hindi"]
                  },
                  "address": {
                    "@type": "PostalAddress",
                    "addressCountry": "IN"
                  },
                  "description": "Leading clean energy company supplying custom biomass briquettes, biomass pellets, and renewable industrial fuels."
                },
                {
                  "@type": "WebSite",
                  "@id": "https://mahaurjarenewables.com/#website",
                  "url": "https://mahaurjarenewables.com",
                  "name": "Mahaurja Renewables",
                  "description": "Mahaurja - Bharat Industrial & Renewables Official Website",
                  "publisher": {
                    "@id": "https://mahaurjarenewables.com/#organization"
                  }
                }
              ]
            })
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Block pinch zoom: trackpads send it as ctrl+wheel, Safari as gesture events
              document.addEventListener('wheel', function(e) { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
              document.addEventListener('gesturestart', function(e) { e.preventDefault(); });
              if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
                document.documentElement.classList.add('production-protection');
                document.addEventListener('contextmenu', function(e) { e.preventDefault(); });
                document.addEventListener('dragstart', function(e) { e.preventDefault(); });
              }
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} ${mukta.variable} ${notoSans.variable} ${playfair.variable}`}>
        <TranslationProvider>
          <Splash />
          <Navbar />
          {children}
          <Footer />
        </TranslationProvider>
      </body>
    </html>
  );
}
