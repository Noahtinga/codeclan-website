import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AmbientBackground from "@/components/AmbientBackground";
import CursorGlow from "@/components/CursorGlow";
import ChatWidget from "@/components/ChatWidget";
import { isLive, site, siteUrl } from "@/lib/site";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"] });

const description =
  "Codeclan bouwt en beheert software en levert developers, testers en IT-specialisten via detachering, consultancy en Team as a Service.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Codeclan | Software, teams en IT-experts",
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "Codeclan",
    title: "Codeclan | Software, teams en IT-experts",
    description,
  },
  twitter: { card: "summary_large_image" },
  // tot de lancering niet in Google
  robots: isLive ? undefined : { index: false, follow: false },
};

// Gestructureerde gegevens voor zoekmachines en AI-assistenten
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: siteUrl,
  logo: `${siteUrl}/logos/codeclan-cirkel.png`,
  email: site.email,
  description,
  sameAs: [site.linkedin, site.instagram],
  address: site.offices.map((o) => ({
    "@type": "PostalAddress",
    streetAddress: o.street,
    postalCode: o.zip,
    addressLocality: o.city,
    addressCountry: "NL",
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${sora.variable} ${mono.variable} antialiased`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <SmoothScroll />
        <AmbientBackground />
        <CursorGlow />
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
