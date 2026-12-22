import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamGrid from "@/components/TeamGrid";
import { Reveal } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  title: "Team | Codeclan",
  description: "Maak kennis met de clan: de developers, testers en het management van Codeclan, als Codeclan-robotjes.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <section className="pt-28 pb-12 md:pt-44">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">{"// Team"}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 max-w-4xl text-[2.3rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                Dit is <span className="text-gradient">de clan.</span>
              </h1>
            </Reveal>
          </div>
        </section>

        <section className="pb-16 lg:pb-24">
          <div className="container-page">
            <TeamGrid />
          </div>
        </section>

        <section className="pb-16 lg:pb-28">
          <div className="container-page">
            <div className="spotlight flex flex-col items-start justify-between gap-6 rounded-[2rem] p-6 md:rounded-[2.5rem] md:flex-row md:items-center md:p-12">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
                  Hier ontbreekt <span className="text-gradient">nog een robot.</span>
                </h2>
                <p className="mt-3 text-muted">Developer, tester of security-specialist? Word lid van de clan.</p>
              </div>
              <Link href="/vacatures" className="btn-primary shrink-0">
                Bekijk vacatures <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
