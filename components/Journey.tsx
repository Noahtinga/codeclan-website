"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const stages = [
  {
    n: "01",
    title: "Detachering",
    sub: "Jij stuurt, wij leveren vakmanschap",
    text: "Een specialist die direct meedraait in jouw team. Ideaal voor capaciteit en specifieke kennis.",
    owner: 15,
  },
  {
    n: "02",
    title: "Team as a Service",
    sub: "Samen sturen, wij leveren het team",
    text: "Een compleet team met eigen werkwijze en kwaliteitsstandaard, flexibel op te schalen per sprint.",
    owner: 55,
  },
  {
    n: "03",
    title: "Software bouwen & beheren",
    sub: "Wij nemen het eigenaarschap",
    text: "Van idee tot productie en daarna. Wij bouwen, testen, releasen en beheren. Jij focust op je organisatie.",
    owner: 95,
  },
];

export default function Journey() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "-66.666%"]);
  const bar = useTransform(scrollYProgress, [0.05, 0.95], ["8%", "100%"]);

  return (
    <section id="werkwijze" ref={ref} className="relative h-[320vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="container-page">
          <p className="eyebrow">{"// Van capaciteit naar eigenaarschap"}</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
            Hoeveel neem je zelf in handen, <span className="text-gradient">en hoeveel wij?</span>
          </h2>

          <div className="mt-10 flex items-center gap-4 font-mono text-xs text-muted">
            <span>jij</span>
            <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-line">
              <motion.div style={{ width: bar }} className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-teal to-orange" />
            </div>
            <span>codeclan</span>
          </div>
        </div>

        <div className="mt-12 overflow-visible">
          <motion.div style={{ x }} className="flex w-[300%] md:w-[300%]">
            {stages.map((s, i) => (
              <Stage key={s.n} s={s} i={i} progress={scrollYProgress} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stage({
  s,
  i,
  progress,
}: {
  s: (typeof stages)[number];
  i: number;
  progress: MotionValue<number>;
}) {
  const center = 0.05 + i * 0.45;
  // Offsets moeten binnen 0..1 blijven en oplopen
  const range = [Math.max(0, center - 0.35), center, Math.min(1, center + 0.35)];
  const opacity = useTransform(progress, range, [i === 0 ? 1 : 0.25, 1, i === 2 ? 1 : 0.25]);
  const scale = useTransform(progress, range, [i === 0 ? 1 : 0.9, 1, i === 2 ? 1 : 0.9]);

  return (
    <div className="w-1/3 px-5 md:px-8">
      <motion.div
        style={{ opacity, scale }}
        className="spotlight mx-auto grid max-w-5xl gap-8 rounded-[2rem] p-8 md:grid-cols-[1fr_1.1fr] md:p-12"
      >
        <div>
          <span className="font-mono text-6xl font-bold text-orange/90 md:text-8xl">{s.n}</span>
          <h3 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">{s.title}</h3>
          <p className="mt-2 font-mono text-sm text-teal">{s.sub}</p>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{s.text}</p>
        </div>
        <div className="flex flex-col justify-center gap-4">
          <Meter label="Verantwoordelijkheid bij Codeclan" value={s.owner} />
          <Meter label="Regie bij jou" value={100 - s.owner} teal />
          <p className="mt-2 text-sm text-muted">
            Je kunt altijd doorgroeien: veel klanten starten met detachering en gaan door naar een team of volledig
            beheer.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function Meter({ label, value, teal = false }: { label: string; value: number; teal?: boolean }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-text/80">{label}</span>
        <span className="font-mono text-muted">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-line">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: false }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${teal ? "bg-teal" : "bg-orange"}`}
        />
      </div>
    </div>
  );
}
