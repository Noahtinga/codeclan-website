"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Code2, Users, UserCheck, Compass, ArrowRight, ArrowUpRight, Check, Plus, ChevronRight } from "lucide-react";
import { services, type Service } from "@/lib/services";
import { Magnetic, Reveal, SectionHead, SpotlightCard } from "./ui";

import { CaseHighlight } from "./Cases";
import { getCase } from "@/lib/cases";
import { PhotoBand, servicePhotos } from "./Photos";

export const icons = { code: Code2, users: Users, user: UserCheck, compass: Compass };

const cvWizard = getCase("cv-wizard");
const bugSquasher = getCase("bug-squasher");

export default function ServicePage({ s }: { s: Service }) {
  const Icon = icons[s.icon];
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <Hero s={s} Icon={Icon} />

      {/* Herken je dit? */}
      <section className="relative py-14 md:py-20 lg:py-32">
        <div className="container-page">
          <SectionHead eyebrow="// Herken je dit?" title="Dit horen we vaak." />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {s.pains.map((p, i) => (
              <Reveal key={p} delay={i * 0.06}>
                <div className="group flex items-start gap-4 rounded-2xl border border-line bg-deep/40 p-6 backdrop-blur transition-colors duration-300 hover:border-orange/40">
                  <span className="mt-0.5 font-mono text-sm text-orange">0{i + 1}</span>
                  <p className="text-lg leading-snug text-text/90">“{p}”</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wat je krijgt */}
      <section className="relative py-14 md:py-20 lg:py-32">
        <div className="container-page">
          <SectionHead eyebrow="// Wat je krijgt" title={<>Zo helpen wij je <span className="text-gradient">verder.</span></>} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {s.offer.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.06}>
                <SpotlightCard className="group h-full p-7 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-ink/60 text-teal transition-colors duration-300 group-hover:border-teal/50">
                      <Check size={18} />
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight">{o.title}</h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted">{o.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {cvWizard && s.slug === "software-ontwikkeling" && (
        <CaseHighlight c={cvWizard} link="Lees hoe de CV Wizard werkt" />
      )}
      {bugSquasher && s.slug === "team-as-a-service" && (
        <CaseHighlight
          c={bugSquasher}
          link="Lees hoe de kast is gebouwd"
          note="Lukt het samen aan de zaagbank, dan komt het met jouw software ook wel goed. 😉"
          showTeam
        />
      )}
      {servicePhotos[s.slug] && <PhotoBand {...servicePhotos[s.slug]} />}

      <Steps steps={s.steps} />

      {/* Past dit bij jou + rollen */}
      <section className="relative py-14 md:py-20 lg:py-32">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="// Past dit bij jou?" title="Dit is voor jou als…" />
            <ul className="mt-10 space-y-4">
              {s.fit.map((f, i) => (
                <Reveal key={f} delay={i * 0.06}>
                  <li className="flex items-start gap-3 text-lg">
                    <Check size={20} className="mt-1 shrink-0 text-orange" />
                    <span className="text-text/90">{f}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="// Expertise" title="Waar je op kunt rekenen." />
            <div className="mt-10 flex flex-wrap gap-3">
              {s.roles.map((r, i) => (
                <Reveal key={r} delay={i * 0.03} y={10}>
                  <span className="inline-flex rounded-full border border-line bg-deep/50 px-4 py-2 font-mono text-sm backdrop-blur transition-colors duration-300 hover:border-orange/60 hover:text-orange">
                    {r}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Faq faq={s.faq} />

      {/* Andere diensten */}
      <section className="relative py-14 md:py-20 lg:py-32">
        <div className="container-page">
          <SectionHead eyebrow="// Andere diensten" title="Of past iets anders beter?" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {others.map((o, i) => {
              const OIcon = icons[o.icon];
              return (
                <Reveal key={o.slug} delay={i * 0.06}>
                  <Link href={`/diensten/${o.slug}`} className="block h-full">
                    <SpotlightCard className="group h-full p-7">
                      <OIcon size={22} className="text-orange" />
                      <h3 className="mt-5 text-lg font-semibold">{o.name}</h3>
                      <p className="mt-2 text-sm text-muted">{o.short}</p>
                      <span className="mt-6 inline-flex items-center gap-1 text-sm text-orange">
                        Bekijk
                        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </SpotlightCard>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function Hero({ s, Icon }: { s: Service; Icon: typeof Code2 }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const iconY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section ref={ref} className="relative flex min-h-[85svh] items-center pt-32 pb-16">
      <div className="container-page grid w-full items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <motion.div style={{ y, opacity }}>
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-1.5 font-mono text-xs text-muted"
            aria-label="Kruimelpad"
          >
            <Link href="/" className="-my-2 py-2 hover:text-text">home</Link>
            <ChevronRight size={12} />
            <Link href="/#diensten" className="-my-2 py-2 hover:text-text">diensten</Link>
            <ChevronRight size={12} />
            <span className="text-orange">{s.slug}</span>
          </motion.nav>
          <h1 className="mt-8 text-[2.3rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {s.title}
            </motion.span>
            <motion.span
              className="text-gradient block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {s.highlight}
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-muted"
          >
            {s.intro}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Magnetic>
              <a href="#contact" className="btn-primary">
                {s.cta} <ArrowRight size={18} />
              </a>
            </Magnetic>
            <a href="#werkwijze" className="btn-ghost">
              Hoe werkt het?
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: iconY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block"
        >
          {/* langzaam draaiende ringen rond het icoon */}
          <motion.div
            className="absolute inset-0 rounded-full border border-dashed border-line"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-10 rounded-full border border-line"
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-orange" />
          </motion.div>
          <motion.div
            className="absolute inset-20 rounded-full border border-line"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
          >
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-teal" />
          </motion.div>
          <div className="spotlight absolute inset-[34%] grid place-items-center rounded-3xl">
            <Icon size={44} className="text-orange" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Steps({ steps }: { steps: Service["steps"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="werkwijze" className="relative py-14 md:py-20 lg:py-32">
      <div className="container-page">
        <SectionHead eyebrow="// Zo werkt het" title="In vier stappen." />
        <div ref={ref} className="relative mt-14">
          <div className="absolute left-0 right-0 top-4 hidden h-px bg-line md:block" />
          <motion.div style={{ width: w }} className="absolute left-0 top-4 hidden h-px bg-gradient-to-r from-orange to-teal md:block" />
          <div className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((st, i) => (
              <Reveal key={st.title} delay={i * 0.08}>
                <div className="group">
                  <span className="relative z-10 grid h-8 w-8 place-items-center rounded-full border border-line bg-ink font-mono text-xs text-orange transition-colors duration-300 group-hover:border-orange/60">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{st.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{st.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq({ faq }: { faq: Service["faq"] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-14 md:py-20 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHead eyebrow="// Veelgestelde vragen" title="Goed om te weten." />
        <div className="divide-y divide-line border-y border-line">
          {faq.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                aria-expanded={open === i}
              >
                <span className="text-lg font-medium transition-colors group-hover:text-orange">{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="shrink-0 text-orange">
                  <Plus size={20} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
