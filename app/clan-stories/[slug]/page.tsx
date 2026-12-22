import type { Metadata } from "next";
import { breadcrumbs, JsonLd, orgId, pageMeta } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import CaseDetail from "@/components/CaseDetail";
import { cases, getCase } from "@/lib/cases";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return pageMeta({
    title: `${c.name} | Clan Stories Codeclan`,
    description: c.intro,
    path: `/clan-stories/${c.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  return (
    <>
      <Navbar />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${c.name}: ${c.tagline}`,
            description: c.intro,
            url: `${siteUrl}/clan-stories/${c.slug}`,
            image: `${siteUrl}${c.logo ?? c.photos?.[0]?.src ?? "/opengraph-image"}`,
            inLanguage: "nl-NL",
            author: { "@id": orgId },
            publisher: { "@id": orgId },
            articleSection: "Clan Stories",
            articleBody: c.sections.map((x) => `${x.title}. ${x.text}`).join("\n\n"),
          },
          breadcrumbs([
            { name: "Clan Stories", path: "/#clan-stories" },
            { name: c.name, path: `/clan-stories/${c.slug}` },
          ]),
        ]}
      />
      <main className="relative z-10">
        <CaseDetail c={c} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
