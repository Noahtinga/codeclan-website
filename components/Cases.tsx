"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cases, type Case } from "@/lib/cases";
import { PhotoCard } from "./Photos";
import { Reveal, SectionHead, SpotlightCard } from "./ui";

export default function Cases() {
  return (
    <section id="clan-stories" className="relative py-16 md:py-24 lg:py-36">
      <div className="container-page">
        <SectionHead
          eyebrow="// Clan Stories"
          title={
            <>
              Eigen projecten, <span className="text-gradient">eigen verhalen.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08} className="h-full">
              <CaseCard c={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Logo op een lichte tegel, of de eerste foto */
export function CaseVisual({ c, sizes = "(min-width: 768px) 30vw, 90vw" }: { c: Case; sizes?: string }) {
  if (c.logo)
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,#FFF6E8_0%,#F2E4CC_75%)]">
        <Image
          src={c.logo}
          alt={`Logo van ${c.name}`}
          fill
          sizes={sizes}
          className="object-contain p-8 transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-105"
        />
      </div>
    );
  const ph = c.photos?.[0];
  if (!ph) return null;
  return (
    <>
      <Image
        src={ph.src}
        alt={ph.alt}
        fill
        sizes={sizes}
        className="object-cover object-[50%_40%] transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
    </>
  );
}

function CaseCard({ c }: { c: Case }) {
  return (
    <Link href={`/clan-stories/${c.slug}`} className="block h-full">
      <SpotlightCard className="group flex h-full flex-col overflow-hidden !p-0">
        <div className="relative h-64 overflow-hidden">
          <CaseVisual c={c} />
          <span className="absolute left-5 top-5 rounded-full bg-ink/75 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-text/85 backdrop-blur">
            {c.label}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="flex items-center justify-between text-xl font-semibold">
            {c.name}
            <ArrowUpRight size={18} className="text-muted transition-all duration-300 group-hover:rotate-45 group-hover:text-orange" />
          </h3>
          <p className="mt-2 text-muted">{c.tagline}</p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {c.stack.slice(0, 3).map((s) => (
              <span key={s} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                {s}
              </span>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}

/** Eén verhaal uitgelicht op een dienstpagina; teksten komen uit lib/cases.ts */
export function CaseHighlight({
  c,
  link,
  note,
  showTeam = false,
}: {
  c: Case;
  link: string;
  note?: string;
  showTeam?: boolean;
}) {
  // Zonder logo: de laatste drie foto's naast elkaar, trapsgewijs
  const trio = c.logo ? [] : (c.photos ?? []).slice(-3);
  return (
    <section className="relative py-14 md:py-20 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHead eyebrow={`// ${c.name}`} title={c.tagline} intro={c.intro} />
          <Reveal delay={0.15}>
            {showTeam && c.team.length > 1 && (
              <p className="mt-5 text-text/85">
                Gebouwd door {c.team.slice(0, -1).join(", ")} en {c.team.at(-1)}.
              </p>
            )}
            {note && <p className="mt-5 text-lg font-medium">{note}</p>}
            <Link
              href={`/clan-stories/${c.slug}`}
              className="group mt-5 -mb-2 inline-flex items-center gap-1.5 py-2 font-medium text-orange"
            >
              {link}
              <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>
        {trio.length === 3 ? (
          <div className="grid grid-cols-3 gap-3 md:gap-5">
            {trio.map((ph, i) => (
              <Reveal key={ph.src} delay={i * 0.08} className={["", "mt-8", "mt-16"][i]}>
                <PhotoCard photo={ph} className="aspect-[9/16]" sizes="(min-width: 1024px) 16vw, 33vw" />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1}>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line">
              <CaseVisual c={c} sizes="(min-width: 1024px) 45vw, 90vw" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
