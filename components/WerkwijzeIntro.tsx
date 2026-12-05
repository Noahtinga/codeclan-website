"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { HeartHandshake, BadgeCheck, GraduationCap, ShieldCheck, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Magnetic, Reveal, SectionHead, SpotlightCard } from "./ui";

const principles = [
  {
    icon: HeartHandshake,
    title: "Persoonlijk en korte lijnen",
    text: "Een vast aanspreekpunt dat je organisatie kent. Geen lagen ertussen, gewoon direct contact.",
  },
  {
    icon: BadgeCheck,
    title: "Vakmensen in vaste dienst",
    text: "Onze specialisten zijn in dienst bij Codeclan. Dat geeft betrokkenheid en continuïteit.",
  },
  {
    icon: GraduationCap,
    title: "Altijd blijven leren",
    text: "Elke twee weken een Clanday, de jaarlijkse Clanweek, certificeringen en conferenties.",
  },
  {
    icon: ShieldCheck,
    title: "Kwaliteit ingebouwd",
    text: "Scrum, CI/CD, code reviews en testautomatisering zijn bij ons de standaard.",
  },
];

const expect = [
  "Eén vast aanspreekpunt voor de hele samenwerking",
  "Snel een concreet voorstel na het eerste gesprek",
  "Regelmatige evaluaties, zodat we op tijd kunnen bijsturen",
  "Kennis die geborgd wordt, ook als mensen wisselen",
  "De mogelijkheid om door te groeien naar een team of volledig beheer",
];

export function WerkwijzeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section ref={ref} className="relative pt-36 pb-20 md:pt-44">
      <motion.div style={{ y, opacity }} className="container-page">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow">
          {"// Werkwijze"}
        </motion.p>
        <h1 className="mt-5 max-w-5xl text-[2.3rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Zo werken we.
          </motion.span>
          <motion.span
            className="text-gradient block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Persoonlijk, snel en met vakmanschap.
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-muted"
        >
          Of je nu één specialist zoekt of een complete applicatie laat bouwen: je werkt met dezelfde mensen, dezelfde
          standaard en dezelfde korte lijnen. Zo pakken we het aan.
        </motion.p>
      </motion.div>
    </section>
  );
}

export function Principles() {
  return (
    <section className="relative pb-24 md:pb-32">
      <div className="container-page">
        <SectionHead eyebrow="// Waar we voor staan" title="Vier dingen die altijd gelden." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <SpotlightCard className="group h-full p-7">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-ink/60 text-orange transition-colors duration-300 group-hover:border-orange/50">
                  <p.icon size={21} />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Expectations() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="spotlight grid gap-10 rounded-[2.5rem] p-8 md:p-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">{"// Wat je van ons kunt verwachten"}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
              Afspraak is <span className="text-gradient">afspraak.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-muted">
              Benieuwd wat dit voor jouw organisatie betekent? We vertellen het je graag in een eerste gesprek.
            </p>
            <div className="mt-8">
              <Magnetic>
                <Link href="/contact" className="btn-primary">
                  Plan een gesprek <ArrowRight size={18} />
                </Link>
              </Magnetic>
            </div>
          </div>
          <ul className="space-y-4 self-center">
            {expect.map((e, i) => (
              <Reveal key={e} delay={i * 0.06}>
                <li className="group flex items-start gap-3 border-b border-line pb-4 text-lg last:border-0">
                  <Check size={20} className="mt-1 shrink-0 text-teal transition-transform duration-300 group-hover:scale-110" />
                  <span className="text-text/90">{e}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
