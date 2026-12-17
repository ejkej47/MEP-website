// Zajednički SEO podaci: naslov, opis, canonical i hreflang za svaku stranicu.
// Svaka stranica mora imati SVOJ canonical, inače je Google tretira kao duplikat početne.

export const BASE_URL = 'https://eecmep.com';
export const LOCALES = ['en', 'sr', 'de'];
export const DEFAULT_LOCALE = 'en';

const OG_LOCALE = { en: 'en_US', sr: 'sr_RS', de: 'de_DE' };
const OG_IMAGE = `${BASE_URL}/og-image.png`;

const PAGES = {
  '': {
    title: {
      en: 'EE&C MEP | Electrical Design & BIM Modeling',
      sr: 'EE&C MEP | MEP i elektro projektovanje, BIM – Srbija',
      de: 'EE&C MEP | Elektroplanung & BIM-Modellierung'
    },
    description: {
      en: 'MEP engineering firm from Pančevo, Serbia. Electrical design, BIM modeling and coordination for data centers, industrial, commercial and residential projects across Europe.',
      sr: 'MEP projektantska firma iz Pančeva, Srbija. Elektro projektovanje, BIM modelovanje i koordinacija za data centre, industrijske, poslovne i stambene objekte u Srbiji i Evropi.',
      de: 'MEP-Ingenieurbüro aus Pančevo, Serbien. Elektroplanung, BIM-Modellierung und Koordination für Rechenzentren, Industrie-, Gewerbe- und Wohnprojekte in ganz Europa.'
    }
  },
  '/o-nama': {
    title: { en: 'About Us', sr: 'O nama', de: 'Über uns' },
    description: {
      en: 'EE&C MEP is an independent engineering consultancy founded in 2023 in Pančevo, Serbia, specializing in MEP design, BIM modeling and multidisciplinary coordination.',
      sr: 'EE&C MEP je nezavisna inženjerska konsultantska firma osnovana 2023. u Pančevu, specijalizovana za MEP projektovanje, BIM modelovanje i multidisciplinarnu koordinaciju.',
      de: 'EE&C MEP ist ein unabhängiges Ingenieurbüro, 2023 in Pančevo (Serbien) gegründet, spezialisiert auf TGA-Planung, BIM-Modellierung und interdisziplinäre Koordination.'
    }
  },
  '/usluge': {
    title: { en: 'Services', sr: 'Usluge', de: 'Leistungen' },
    description: {
      en: 'Electrical design for high and low voltage systems and lighting, BIM modeling in Revit, clash detection and MEP coordination – from concept to as-built documentation.',
      sr: 'Projektovanje instalacija jake i slabe struje i osvetljenja, BIM modelovanje u Revitu, clash detection i MEP koordinacija – od idejnog rešenja do projekta izvedenog stanja.',
      de: 'Elektroplanung für Stark- und Schwachstrom und Beleuchtung, BIM-Modellierung in Revit, Kollisionsprüfung und TGA-Koordination – vom Konzept bis zur Bestandsdokumentation.'
    }
  },
  '/projekti': {
    title: { en: 'Projects', sr: 'Projekti', de: 'Projekte' },
    description: {
      en: 'Selected projects: Yondr data center London, ESMC Dresden, Amazon logistics centers, Siemens Campus Erlangen, Scandic Hotel Frankfurt and projects across Serbia.',
      sr: 'Izdvojeni projekti: Yondr data centar London, ESMC Drezden, Amazon logistički centri, Siemens kampus Erlangen, hotel Scandic Frankfurt i projekti širom Srbije.',
      de: 'Ausgewählte Projekte: Yondr Rechenzentrum London, ESMC Dresden, Amazon Logistikzentren, Siemens Campus Erlangen, Scandic Hotel Frankfurt und Projekte in Serbien.'
    }
  },
  '/ljudi': {
    title: { en: 'People', sr: 'Ljudi', de: 'Team' },
    description: {
      en: 'Meet the EE&C MEP team of electrical engineers, BIM modelers and coordinators.',
      sr: 'Upoznajte tim EE&C MEP – inženjere elektrotehnike, BIM modelare i koordinatore.',
      de: 'Lernen Sie das Team von EE&C MEP kennen – Elektroingenieure, BIM-Modellierer und Koordinatoren.'
    }
  },
  '/karijere': {
    title: { en: 'Careers', sr: 'Karijera', de: 'Karriere' },
    description: {
      en: 'Careers at EE&C MEP: join our team of electrical engineers and BIM specialists in Pančevo working on international projects.',
      sr: 'Karijera u EE&C MEP: pridružite se timu inženjera elektrotehnike i BIM stručnjaka u Pančevu koji radi na međunarodnim projektima.',
      de: 'Karriere bei EE&C MEP: Werden Sie Teil unseres Teams aus Elektroingenieuren und BIM-Spezialisten in Pančevo mit internationalen Projekten.'
    }
  },
  '/kontakt': {
    title: { en: 'Contact Us', sr: 'Kontakt', de: 'Kontakt' },
    description: {
      en: 'Contact EE&C MEP: Oslobođenja 25V/11, 26000 Pančevo, Serbia · +381 64 1187381 · office@eecmep.com',
      sr: 'Kontakt EE&C MEP: Oslobođenja 25V/11, 26000 Pančevo, Srbija · +381 64 1187381 · office@eecmep.com',
      de: 'Kontakt EE&C MEP: Oslobođenja 25V/11, 26000 Pančevo, Serbien · +381 64 1187381 · office@eecmep.com'
    }
  },
  '/politika-privatnosti': {
    title: { en: 'Privacy Policy', sr: 'Politika privatnosti', de: 'Datenschutzrichtlinie' },
    description: {
      en: 'Privacy policy of the EE&C MEP website.',
      sr: 'Politika privatnosti sajta EE&C MEP.',
      de: 'Datenschutzrichtlinie der Website von EE&C MEP.'
    }
  },
  '/uslovi-koriscenja': {
    title: { en: 'Terms of Service', sr: 'Uslovi korišćenja', de: 'Nutzungsbedingungen' },
    description: {
      en: 'Terms of service of the EE&C MEP website.',
      sr: 'Uslovi korišćenja sajta EE&C MEP.',
      de: 'Nutzungsbedingungen der Website von EE&C MEP.'
    }
  }
};

export const SITEMAP_ROUTES = Object.keys(PAGES);

export function languageAlternates(route) {
  const languages = {};
  for (const l of LOCALES) languages[l] = `${BASE_URL}/${l}${route}`;
  languages['x-default'] = `${BASE_URL}/${DEFAULT_LOCALE}${route}`;
  return languages;
}

export function pageMetadata(lang, route) {
  const l = LOCALES.includes(lang) ? lang : DEFAULT_LOCALE;
  const page = PAGES[route];
  const title = page.title[l];
  const description = page.description[l];
  const url = `${BASE_URL}/${l}${route}`;
  const fullTitle = route === '' ? title : `${title} | EE&C MEP`;

  return {
    // Početna ima pun naslov; ostale idu kroz šablon "%s | EE&C MEP" iz layout-a.
    title: route === '' ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(route) },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[l],
      url,
      title: fullTitle,
      description,
      siteName: 'EE&C MEP',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: fullTitle }]
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [OG_IMAGE] }
  };
}
