import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Careers from "@/components/Careers";
import VacatureList from "@/components/VacatureList";
import ApplyForm from "@/components/ApplyForm";
import { Reveal } from "@/components/ui";
import { PhotoMarquee, VacatureHeroPhotos } from "@/components/Photos";
import { photos } from "@/lib/photos";

export const metadata: Metadata = pageMeta({
  title: "Vacatures | Werken bij Codeclan",
  description:
    "Developer, tester of security-specialist? Bekijk de vacatures van Codeclan: vast in dienst, elke twee weken een Clanday en opdrachten door heel Nederland.",
  path: "/vacatures",
});

export default function VacaturesPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <section className="pt-28 pb-12 md:pt-44">
          <div className="container-page grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Reveal>
                <p className="eyebrow">{"// Vacatures"}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-5 max-w-4xl text-[2.3rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                  Join the Codeclan, <span className="text-gradient inline-block">driven by passion.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                  We zoeken developers, testers en security-specialisten met passie voor techniek. Solliciteren? Gewoon
                  een kop koffie.
                </p>
              </Reveal>
            </div>
            <VacatureHeroPhotos />
          </div>
        </section>

        <section className="pb-16 lg:pb-24">
          <div className="container-page">
            <VacatureList />
          </div>
        </section>

        <section className="pb-8">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">{"// Zo ziet de clan eruit"}</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
                Collega&apos;s die je <span className="text-gradient">ook buiten het werk ziet.</span>
              </h2>
            </Reveal>
          </div>
          <div className="mt-12">
            <PhotoMarquee
              items={[
                photos.villa,
                photos.ffRennen,
                photos.pizzaPark,
                photos.koken,
                photos.selfie,
                photos.teamindeling,
                photos.oeteldonk,
                photos.pizza,
                photos.terras,
                photos.beursteam,
                photos.winkelwagen,
                photos.aigrunn,
              ]}
            />
          </div>
        </section>

        <Careers showButtons={false} />

        <section id="open-sollicitatie" className="py-14 md:py-20 lg:py-32">
          <div className="container-page">
            <div className="spotlight grid gap-10 rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-14 lg:grid-cols-2">
              <div>
                <p className="eyebrow">{"// Open sollicitatie"}</p>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
                  Staat jouw rol er niet tussen?
                </h2>
                <p className="mt-5 max-w-md text-lg text-muted">
                  Stuur een open sollicitatie. We zijn altijd benieuwd naar goede vakmensen.
                </p>
              </div>
              <ApplyForm vacature="Open sollicitatie" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
