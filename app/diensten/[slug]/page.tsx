import type { Metadata } from "next";
import { breadcrumbs, JsonLd, orgId, pageMeta } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import ServicePage from "@/components/ServicePage";
import { getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: `${s.name} | Codeclan`, description: s.intro, path: `/diensten/${s.slug}` });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  return (
    <>
      <Navbar />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            serviceType: s.name,
            description: s.intro,
            url: `${siteUrl}/diensten/${s.slug}`,
            provider: { "@id": orgId },
            areaServed: { "@type": "Country", name: "Nederland" },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: s.name,
              itemListElement: s.offer.map((o) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: o.title, description: o.text },
              })),
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: s.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
          breadcrumbs([
            { name: "Diensten", path: "/#diensten" },
            { name: s.name, path: `/diensten/${s.slug}` },
          ]),
        ]}
      />
      <main className="relative z-10">
        <ServicePage s={s} />
        <Contact defaultSubject={s.subject} />
      </main>
      <Footer />
    </>
  );
}
