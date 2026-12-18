"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Clock, Coffee, MapPin, MessageCircle, Plus, Sparkles, Wallet, GraduationCap } from "lucide-react";
import { vacatures, type Vacature } from "@/lib/vacatures";
import ApplyForm from "./ApplyForm";
import ChallengeGate, { hasChallenge } from "./ChallengeGate";
import { Magnetic, Reveal, SpotlightCard } from "./ui";

function Block({ title, sub, items, icon: Icon = Check }: { title: string; sub?: string; items: string[]; icon?: typeof Check }) {
  return (
    <Reveal>
      <div className="border-t border-line pt-10">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {sub && <p className="mt-2 text-muted">{sub}</p>}
        <ul className="mt-6 space-y-3">
          {items.map((t) => (
            <li key={t} className="group flex items-start gap-3 leading-relaxed text-text/85">
              <Icon size={18} className="mt-1 shrink-0 text-orange transition-transform duration-300 group-hover:scale-110" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function VacatureDetail({ v }: { v: Vacature }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const others = vacatures.filter((o) => o.slug !== v.slug && (o.category === "Stage") === (v.category === "Stage")).slice(0, 3);

  const meta = [
    { icon: MapPin, text: v.location },
    { icon: Clock, text: v.hours },
    { icon: Wallet, text: v.salary },
    { icon: GraduationCap, text: v.level },
  ];

  return (
    <>
      <section ref={ref} className="relative pt-28 pb-16 md:pt-44">
        <motion.div style={{ y, opacity }} className="container-page">
          <nav className="flex items-center gap-1.5 font-mono text-xs text-muted" aria-label="Kruimelpad">
            <Link href="/" className="-my-2 py-2 hover:text-text">home</Link>
            <ChevronRight size={12} />
            <Link href="/vacatures" className="-my-2 py-2 hover:text-text">vacatures</Link>
            <ChevronRight size={12} />
            <span className="text-orange">{v.slug}</span>
          </nav>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 font-mono text-xs uppercase tracking-wider">
            <span className="text-orange">{v.category}</span> <span className="text-muted">·</span>{" "}
            <span className="text-teal">{v.level}</span>
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-4xl text-[2.2rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {v.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {meta.map((m) => (
              <span key={m.text} className="flex items-center gap-2 rounded-full border border-line bg-deep/50 px-4 py-2 text-sm backdrop-blur">
                <m.icon size={15} className="text-orange" /> {m.text}
              </span>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <a href="#solliciteer" className="btn-primary">
                Solliciteer direct <ArrowRight size={18} />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-12">
            <Reveal>
              <p className="text-xl leading-relaxed text-text/90">{v.intro}</p>
            </Reveal>
            <Block title="Wat ga je doen?" sub={v.tasksIntro} items={v.tasks} />
            <Block title="Wat neem je mee?" items={v.requirements} />
            {v.plus && <Block title="Pluspunten" items={v.plus} icon={Plus} />}
            <Block title="Wat krijg je van ons?" items={v.offer} icon={Sparkles} />
          </div>

          {/* Plakkende samenvatting */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <SpotlightCard tilt={false} className="p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">In het kort</p>
              <ul className="mt-5 space-y-3 text-sm">
                {meta.map((m) => (
                  <li key={m.text} className="flex items-center gap-3">
                    <m.icon size={16} className="text-orange" /> {m.text}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {v.stack.map((s) => (
                  <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                    {s}
                  </span>
                ))}
              </div>
              <a href="#solliciteer" className="btn-primary mt-7 w-full justify-center">
                Solliciteer <ArrowRight size={16} />
              </a>
            </SpotlightCard>
          </aside>
        </div>
      </section>

      {/* Procedure */}
      <section className="py-12 lg:py-20">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">{"// Zo gaat het"}</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Geen ingewikkelde procedure.</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: ArrowUpRight, title: "Je solliciteert", text: "Laat je gegevens en cv achter. Een motivatie mag, maar hoeft niet." },
              { icon: Coffee, title: "Kop koffie", text: "We maken kennis op kantoor of digitaal, informeel en eerlijk." },
              { icon: MessageCircle, title: "Welkom in de clan", text: "Klikt het? Dan gaan we samen op zoek naar een opdracht die bij je past." },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <SpotlightCard className="group h-full p-6">
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <s.icon size={22} className="mt-4 text-orange" />
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sollicitatieformulier */}
      <section id="solliciteer" className="py-12 lg:py-20">
        <div className="container-page">
          <div className="spotlight grid gap-10 rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-14 lg:grid-cols-2">
            <div>
              <p className="eyebrow">{"// Solliciteer"}</p>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
                Zin om de clan te <span className="text-gradient">versterken?</span>
              </h2>
              <p className="mt-5 max-w-md text-lg text-muted">
                Je solliciteert op <span className="text-text">{v.title}</span>. We nemen snel contact met je op.
              </p>
              {hasChallenge(v.slug) && (
                <p className="mt-6 max-w-md border-l-2 border-orange/60 pl-4 text-text/80">
                  Eerst een korte challenge: één vraag uit je vakgebied, zo gedaan. Fout? Gewoon nog een keer proberen.
                </p>
              )}
            </div>
            <ChallengeGate slug={v.slug}>
              <ApplyForm vacature={v.title} />
            </ChallengeGate>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="py-12 lg:py-20">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-semibold tracking-tight">Andere vacatures</h2>
              <Link href="/vacatures" className="btn-ghost">
                Alle vacatures <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/vacatures/${o.slug}`} className="block">
                  <SpotlightCard className="group h-full p-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-orange">{o.category}</p>
                    <h3 className="mt-3 text-lg font-semibold transition-colors group-hover:text-orange">{o.title}</h3>
                    <p className="mt-2 text-sm text-muted">{o.short}</p>
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
