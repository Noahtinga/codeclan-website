"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { CalendarDays, Tent, Mic, Wallet, Laptop, MapPin, ArrowRight } from "lucide-react";
import { Magnetic, Reveal, SpotlightCard } from "./ui";
import { PhotoCard } from "./Photos";
import { photos } from "@/lib/photos";

const perks = [
  { icon: CalendarDays, title: "Clanday", text: "Elke twee weken een hele werkdag voor je eigen ontwikkeling, certificeringen en kennisdeling." },
  { icon: Tent, title: "Clantrip", text: "Jaarlijks een midweek weg met de hele clan, met teamprojecten en lol." },
  { icon: Mic, title: "Conferenties", text: "Naar J-Fall, Devoxx en andere events. We moedigen het aan." },
  { icon: Wallet, title: "Sterke voorwaarden", text: "€3.500 tot €7.000 bruto per maand, 8,33% vakantiegeld, 4% eindejaarsuitkering en mobiliteitsbudget." },
  { icon: Laptop, title: "Hybride werken", text: "Thuiswerkvergoeding en telefoonbudget. Werk waar je het best werkt." },
  { icon: MapPin, title: "Heel Nederland", text: "Opdrachten door het hele land, kantoren in Den Bosch en Groningen." },
];

export default function Careers({ showButtons = true }: { showButtons?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["5%", "-25%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-25%", "5%"]);

  return (
    <section id="werken-bij" ref={ref} className="relative overflow-hidden py-16 md:py-24 lg:py-36">
      {/* Grote tekst die met het scrollen meeschuift */}
      <div aria-hidden className="pointer-events-none select-none font-semibold leading-none tracking-tighter">
        <motion.div style={{ x: x1 }} className="whitespace-nowrap text-[18vw] text-text/[0.04]">
          join the clan · join the clan ·
        </motion.div>
        <motion.div style={{ x: x2 }} className="-mt-[4vw] whitespace-nowrap text-[18vw] text-orange/[0.05]">
          driven by passion · driven by passion ·
        </motion.div>
      </div>

      <div className="container-page relative -mt-[12vw]">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Reveal>
              <p className="eyebrow">{"// Werken bij Codeclan"}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
                Techneut met passie? <span className="text-gradient">Word lid van de clan.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Een ambitieuze club vakmensen met passie voor techniek. Je werkt aan uitdagende opdrachten en krijgt alle
                ruimte om te groeien. Solliciteren? Gewoon een kop koffie.
              </p>
            </Reveal>
            {showButtons && (
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <Link href="/vacatures" className="btn-primary">
                    Bekijk vacatures <ArrowRight size={18} />
                  </Link>
                </Magnetic>
                <Link href="/vacatures#open-sollicitatie" className="btn-ghost">
                  Open sollicitatie
                </Link>
              </div>
            </Reveal>
            )}
            <Reveal delay={0.2}>
              <PhotoCard
                photo={photos.ffRennen}
                parallax
                position="50% 55%"
                className="mt-10 aspect-[4/3]"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
          </div>

          <div className="grid gap-4 self-start sm:grid-cols-2">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <SpotlightCard className="group flex h-full gap-4 p-5 sm:block sm:p-6">
                  <p.icon
                    size={22}
                    className="mt-0.5 shrink-0 text-orange transition-transform duration-500 group-hover:scale-110"
                  />
                  <div>
                    <h3 className="font-semibold sm:mt-4">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
