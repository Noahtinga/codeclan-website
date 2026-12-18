"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "motion/react";
import { expertises } from "@/lib/site";
import { Reveal, SectionHead } from "./ui";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

// Feitelijke cijfers van de huidige site. Aanvullen met eigen cijfers zodra die er zijn.
const stats = [
  { to: 25, suffix: "+", label: "grote opdrachtgevers" },
  { to: 26, suffix: "", label: "Clandays per jaar voor groei" },
  { to: 100, suffix: "%", label: "specialisten in vaste dienst, geen freelancers" },
  { to: 5, suffix: "+", label: "jaar ervaring per specialist" },
];

export default function Expertise() {
  return (
    <section className="relative py-16 md:py-24 lg:py-36">
      <div className="container-page">
        <SectionHead
          eyebrow="// Expertise"
          title="Van backend tot beveiliging."
          intro="Onze developers, testers en specialisten werken met de technieken waar grote organisaties op draaien."
        />

        <div className="mt-12 flex flex-wrap gap-3">
          {expertises.map((e, i) => (
            <Reveal key={e} delay={i * 0.03} y={14}>
              <span className="group relative inline-flex cursor-default items-center overflow-hidden rounded-full border border-line bg-deep/50 px-5 py-2.5 text-sm backdrop-blur transition-all duration-300 hover:border-orange/60 hover:text-orange">
                                <span className="relative font-mono">{e}</span>
              </span>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="group bg-ink/80 p-7 transition-colors duration-500 hover:bg-deep md:p-9">
              <div className="text-4xl font-semibold tracking-tight text-text transition-colors duration-300 group-hover:text-orange md:text-6xl">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
