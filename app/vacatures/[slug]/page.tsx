import type { Metadata } from "next";
import { breadcrumbs, JsonLd, orgId, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VacatureDetail from "@/components/VacatureDetail";
import { getVacature, vacatures, type Vacature } from "@/lib/vacatures";
import { site, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return vacatures.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVacature(slug);
  if (!v) return {};
  return pageMeta({ title: `${v.title} | Vacatures Codeclan`, description: v.short, path: `/vacatures/${v.slug}` });
}

// Datum waarop de vacatures op de nieuwe site zijn gezet; bijwerken bij nieuwe vacatures
const DATE_POSTED = "2026-12-01";

/** JobPosting-gegevens, zodat Google de vacature in Google for Jobs kan tonen */
function jobPosting(v: Vacature) {
  const amounts = [...v.salary.matchAll(/(\d{1,2}\.\d{3})/g)].map((m) => Number(m[1].replace(".", "")));
  // Noemt de vacature een kantoorstad, dan alleen dat kantoor; anders beide
  const named = site.offices.filter((o) => v.location.startsWith(o.city));
  const offices = named.length ? named : site.offices;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: v.title,
    description: [v.intro, ...v.tasks.map((t) => `• ${t}`), ...v.requirements.map((r) => `• ${r}`)].join("\n"),
    datePosted: DATE_POSTED,
    employmentType:
      v.category === "Stage" ? "INTERN" : v.hours.includes("Part") ? ["FULL_TIME", "PART_TIME"] : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      sameAs: siteUrl,
      logo: `${siteUrl}/logos/codeclan-cirkel.png`,
    },
    directApply: true,
    identifier: { "@type": "PropertyValue", name: site.name, value: v.slug },
    jobLocation: offices.map((o) => ({
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: o.street,
        postalCode: o.zip,
        addressLocality: o.city,
        addressCountry: "NL",
      },
    })),
    url: `${siteUrl}/vacatures/${v.slug}`,
    ...(amounts.length === 2 && {
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "EUR",
        value: { "@type": "QuantitativeValue", minValue: amounts[0], maxValue: amounts[1], unitText: "MONTH" },
      },
    }),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getVacature(slug);
  if (!v) notFound();
  return (
    <>
      <Navbar />
      <JsonLd
        data={[
          jobPosting(v),
          breadcrumbs([
            { name: "Vacatures", path: "/vacatures" },
            { name: v.title, path: `/vacatures/${v.slug}` },
          ]),
        ]}
      />
      <main className="relative z-10">
        <VacatureDetail v={v} />
      </main>
      <Footer />
    </>
  );
}
