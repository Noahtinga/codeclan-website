import type { Metadata } from "next";
import { expertises, site, siteUrl } from "./site";

export const defaultDescription =
  "Codeclan bouwt en beheert software en levert developers, testers en IT-specialisten via detachering, consultancy en Team as a Service.";

/**
 * Metadata per pagina. Zet ook titel, tekst en adres voor het deelvoorbeeld
 * (LinkedIn, WhatsApp, Teams), anders tonen die overal de homepage.
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      type: "website",
      locale: "nl_NL",
      siteName: site.name,
      title,
      description,
      url: `${siteUrl}${path}`,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const orgId = `${siteUrl}/#organisatie`;

const postalAddress = (o: (typeof site.offices)[number]) => ({
  "@type": "PostalAddress",
  streetAddress: o.street,
  postalCode: o.zip,
  addressLocality: o.city,
  addressCountry: "NL",
});

/** Organisatie, kantoren en website: de basis die Google en AI-assistenten over Codeclan lezen */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      legalName: site.legalName,
      identifier: { "@type": "PropertyValue", propertyID: "KvK", value: site.kvk },
      url: siteUrl,
      logo: `${siteUrl}/logos/codeclan-cirkel.png`,
      image: `${siteUrl}/opengraph-image`,
      email: site.email,
      description: defaultDescription,
      slogan: "Join the clan, driven by passion",
      areaServed: { "@type": "Country", name: "Nederland" },
      knowsAbout: expertises,
      sameAs: [site.linkedin, site.instagram],
      address: site.offices.map(postalAddress),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: site.email,
        availableLanguage: "Dutch",
      },
      department: site.offices.map((o) => ({
        "@type": "ProfessionalService",
        name: `${site.name} ${o.city}`,
        address: postalAddress(o),
        email: site.email,
        url: `${siteUrl}/contact`,
        openingHours: "Mo-Fr 09:00-17:00",
        parentOrganization: { "@id": orgId },
      })),
      subOrganization: { "@type": "Organization", name: "LGITS", url: site.lgits },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: site.name,
      url: siteUrl,
      inLanguage: "nl-NL",
      publisher: { "@id": orgId },
    },
  ],
};

/** Kruimelpad voor de zoekresultaten */
export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
