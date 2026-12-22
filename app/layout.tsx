import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AmbientBackground from "@/components/AmbientBackground";
import CursorGlow from "@/components/CursorGlow";
import { isLive, siteUrl } from "@/lib/site";
import { defaultDescription, JsonLd, pageMeta, siteGraph } from "@/lib/seo";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono-jb", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMeta({ title: "Codeclan | Software, teams en IT-experts", description: defaultDescription, path: "" }),
  // tot de lancering niet in Google
  robots: isLive ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${sora.variable} ${mono.variable} antialiased`}>
      <body>
        <JsonLd data={siteGraph} />
        <SmoothScroll />
        <AmbientBackground />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
