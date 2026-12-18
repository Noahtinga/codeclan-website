"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Coffee, Search, Rocket, ShieldCheck } from "lucide-react";
import { Reveal, SectionHead } from "./ui";

const steps = [
  { icon: Coffee, title: "Kennismaken", text: "Een kop koffie, geen salespraatje. We willen je vraag en je organisatie echt begrijpen." },
  { icon: Search, title: "Voorstel & match", text: "Binnen een week een concreet voorstel: de juiste specialist, een team of een bouwplan." },
  { icon: Rocket, title: "Starten & leveren", text: "Korte lijnen, vaste aanspreekpunten en zichtbare voortgang per sprint." },
  { icon: ShieldCheck, title: "Borgen & beheren", text: "Kennis blijft geborgd. Wil je dat wij het beheer overnemen? Dat kan." },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative py-16 md:py-24 lg:py-36">
      <div className="container-page grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead
            eyebrow="// Zo werken we"
            title="Snel van vraag naar resultaat."
            intro="Geen ingewikkelde trajecten. Persoonlijke aandacht en korte lijnen, van het eerste gesprek tot en met beheer."
          />
        </div>

        <div ref={ref} className="relative pl-10">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-line" />
          <motion.div style={{ height: h }} className="absolute left-[15px] top-2 w-px bg-gradient-to-b from-orange to-teal" />
          <div className="space-y-14">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={0.05}>
                <div className="group relative">
                  <span className="absolute -left-10 top-0 grid h-8 w-8 place-items-center rounded-full border border-line bg-ink text-orange transition-all duration-300 group-hover:border-orange/60">
                    <s.icon size={15} />
                  </span>
                  <p className="font-mono text-xs text-muted">stap 0{i + 1}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-md leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
