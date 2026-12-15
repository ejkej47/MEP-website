import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"; 
import "../../styles/globals.css";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import CookieBanner from "../../components/common/CookieBanner";
import { getDictionary } from "../../dictionaries/getDictionary";

import { BASE_URL, LOCALES, pageMetadata } from "../../lib/seo";

// Samo /en, /sr i /de postoje; sve ostalo (npr. /favicon.ico, /logo.svg) vraća 404 umesto početne.
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  // Osnova za sve stranice; svaka stranica sama postavlja naslov, opis i canonical.
  const home = pageMetadata(params.lang, "");
  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: home.title.absolute,
      template: "%s | EE&C MEP"
    },
    description: home.description,
    authors: [{ name: "EE&C MEP" }],
    creator: "EE&C MEP",
    robots: { index: true, follow: true },
    openGraph: home.openGraph,
    twitter: home.twitter,
  };
}

export default async function RootLayout({ children, params }) {
  const dict = await getDictionary(params.lang);

  const seoDescriptions = {
    en: "MEP engineering consultancy from Pančevo, Serbia: electrical design (high and low voltage, lighting), BIM modeling and MEP coordination for data centers, industrial, commercial and residential buildings in Germany, the United Kingdom and Serbia.",
    sr: "Inženjerska konsultantska firma iz Pančeva: projektovanje elektroinstalacija (jaka i slaba struja, osvetljenje), BIM modelovanje i MEP koordinacija za data centre, industrijske, poslovne i stambene objekte u Nemačkoj, Velikoj Britaniji i Srbiji.",
    de: "MEP-Ingenieurbüro aus Pančevo, Serbien: Elektroplanung (Stark- und Schwachstrom, Beleuchtung), BIM-Modellierung und TGA-Koordination für Rechenzentren, Industrie-, Gewerbe- und Wohngebäude in Deutschland, Großbritannien und Serbien."
  };
  const currentDesc = seoDescriptions[params.lang] || seoDescriptions.en;

  // Strukturirani podaci (JSON-LD) za Google i AI pretraživače
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${BASE_URL}/#organization`,
        "name": "EE&C MEP",
        "alternateName": ["EECMEP", "EE&C MEP Pančevo"],
        "url": BASE_URL,
        "logo": `${BASE_URL}/logo.png`,
        "image": `${BASE_URL}/og-image.png`,
        "description": currentDesc,
        "foundingDate": "2023",
        "founder": { "@type": "Person", "name": "Uroš Milenković" },
        "email": "office@eecmep.com",
        "telephone": "+381641187381",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Oslobođenja 25V/11",
          "postalCode": "26000",
          "addressLocality": "Pančevo",
          "addressCountry": "RS"
        },
        "areaServed": [
          { "@type": "Country", "name": "Serbia" },
          { "@type": "Country", "name": "Germany" },
          { "@type": "Country", "name": "United Kingdom" }
        ],
        "knowsLanguage": ["sr", "en", "de"],
        "sameAs": [
          "https://linkedin.com/company/eecmep",
          "https://instagram.com/eecmep",
          "https://tiktok.com/@eecmep"
        ],
        "knowsAbout": [
          "MEP Engineering",
          "Electrical Design",
          "High and Low Voltage Installations",
          "Lighting Design",
          "BIM Modeling",
          "Autodesk Revit",
          "BIM Coordination",
          "Clash Detection",
          "Data Center Electrical Design",
          "Industrial and Logistics Buildings"
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        "url": BASE_URL,
        "name": "EE&C MEP",
        "inLanguage": ["en", "sr", "de"],
        "publisher": { "@id": `${BASE_URL}/#organization` }
      }
    ]
  };

  return (
    <html lang={params.lang}>
      <body className="flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        
        <Navbar lang={params.lang} dict={dict.navbar} />
        
        <main className="flex-1">
          {children}
        </main>

        <Footer lang={params.lang} dict={dict.footer} />
        <CookieBanner dict={dict.cookieConsent} />
        <Analytics />
        <Script 
          src="https://cloud.umami.is/script.js" 
          data-website-id="1c3218bb-6c96-46f8-98bf-57764abaaf5f" 
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}