"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, ChevronRight } from "lucide-react";
import { cases, type Case } from "@/lib/cases";
import { team } from "@/lib/team";
import TeamBot from "./TeamBot";
import { PhotoCard } from "./Photos";
import { CaseVisual } from "./Cases";
import { Reveal, SectionHead, SpotlightCard } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CaseDetail({ c }: { c: Case }) {
  const next =
    cases[(cases.findIndex((o) => o.slug === c.slug) + 1) % cases.length];
  const extraPhotos = c.photos?.slice(1) ?? [];
  // staande foto's naast elkaar in drie kolommen; anders twee klein en de laatste breed
  const tall = extraPhotos.length === 3 && extraPhotos.every((p) => p.h > p.w);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-1.5 font-mono text-xs text-muted"
              aria-label="Kruimelpad"
            >
              <Link href="/" className="-my-2 py-2 hover:text-text">
                home
              </Link>
              <ChevronRight size={12} />
              <Link href="/#clan-stories" className="-my-2 py-2 hover:text-text">
                clan stories
              </Link>
              <ChevronRight size={12} />
              <span className="text-orange">{c.slug}</span>
            </motion.nav>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.7, ease }}
              className="eyebrow mt-8"
            >
              {`// ${c.label}`}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8, ease }}
              className="mt-4 text-[2.4rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
            >
              {c.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease }}
              className="text-gradient mt-3 text-2xl font-semibold md:text-3xl"
            >
              {c.tagline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              {c.intro}
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 1, ease }}
            className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line shadow-2xl shadow-black/40"
          >
            <CaseVisual c={c} sizes="(min-width: 1024px) 40vw, 90vw" />
          </motion.div>
        </div>
      </section>

      {/* Kerncijfers */}
      <section className="relative py-10">
        <div className="container-page grid gap-4 md:grid-cols-3">
          {c.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <div className="h-full rounded-3xl border border-line bg-deep/40 p-6 backdrop-blur">
                <p className="text-gradient text-4xl font-semibold tracking-tight md:text-5xl">
                  {s.value}
                </p>
                <p className="mt-2 text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Het verhaal */}
      <section className="relative py-14 md:py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="space-y-10">
            {c.sections.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="flex gap-5">
                  <span className="mt-1 font-mono text-sm text-orange">
                    0{i + 1}
                  </span>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {s.title}
                    </h2>
                    <p className="mt-3 text-lg leading-relaxed text-muted">
                      {s.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {extraPhotos.length > 0 ? (
            <div className={`grid gap-4 lg:sticky lg:top-28 ${tall ? "grid-cols-3" : "grid-cols-2"}`}>
              {extraPhotos.map((ph, i) => (
                <Reveal
                  key={ph.src}
                  delay={i * 0.08}
                  className={tall ? ["", "mt-8", "mt-16"][i] : i === 1 ? "mt-10" : i === 2 ? "col-span-2" : ""}
                >
                  <PhotoCard
                    photo={ph}
                    className={tall ? "aspect-[9/16]" : i === 2 ? "aspect-[16/10]" : "aspect-[3/4]"}
                    position={!tall && i === 2 ? "50% 55%" : "center"}
                    sizes={tall ? "(min-width: 1024px) 16vw, 33vw" : "(min-width: 1024px) 25vw, 50vw"}
                  />
                </Reveal>
              ))}
            </div>
          ) : c.flow ? (
            <Reveal className="lg:sticky lg:top-28">
              <SpotlightCard className="p-7 md:p-8">
                <p className="eyebrow">{"// Zo werkt het"}</p>
                <ol className="mt-6 space-y-4 font-mono text-sm">
                  {c.flow.map((step, i, all) => (
                    <li key={step} className="flex items-center gap-3">
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border text-[11px] ${i === all.length - 1 ? "border-teal bg-teal text-ink" : "border-line text-orange"}`}
                      >
                        {i + 1}
                      </span>
                      <span
                        className={
                          i === all.length - 1 ? "text-teal" : "text-text/85"
                        }
                      >
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </SpotlightCard>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* Gebouwd door */}
      {c.team.length > 0 && (
        <section className="relative py-14 md:py-20 lg:py-28">
          <div className="container-page">
            <SectionHead
              eyebrow="// Gebouwd door Codeclan"
              title="Het team erachter."
            />
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
              <div className="flex flex-wrap gap-6">
                {c.team.map((name, i) => {
                  const m = team.find((t) => t.name === name);
                  return (
                    <Reveal key={name} delay={i * 0.06}>
                      <div className="group flex w-32 flex-col items-center text-center">
                        <div className="transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                          {m ? (
                            <TeamBot m={m} size={96} delay={i * 0.4} />
                          ) : (
                            <div className="grid h-[112px] w-24 place-items-center rounded-3xl border border-line bg-deep/50 text-2xl font-semibold text-orange">
                              {name[0]}
                            </div>
                          )}
                        </div>
                        <p className="mt-3 font-semibold">{name}</p>
                        {m && <p className="text-sm text-muted">{m.role}</p>}
                      </div>
                    </Reveal>
                  );
                })}
              </div>
              <Reveal>
                <div className="rounded-3xl border border-line bg-deep/40 p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted">
                    {c.stackLabel ?? "Gebouwd met"}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-line bg-ink/50 px-3 py-1.5 font-mono text-xs text-text/85"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {c.team.length === 0 && (
        <section className="relative pb-16">
          <div className="container-page">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-line bg-deep/40 p-6">
                <p className="mr-2 font-mono text-xs uppercase tracking-widest text-muted">
                  {c.stackLabel ?? "Gebouwd met"}
                </p>
                {c.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line bg-ink/50 px-3 py-1.5 font-mono text-xs text-text/85"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Meer Clan Stories */}
      <section className="relative pb-16 lg:pb-24">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 border-t border-line pt-10">
          <Link href="/#clan-stories" className="btn-ghost">
            <ArrowLeft size={16} /> Alle Clan Stories
          </Link>
          <Link
            href={`/clan-stories/${next.slug}`}
            className="group flex items-center gap-2 py-2 text-lg font-semibold"
          >
            Volgende: {next.name}
            <ArrowUpRight
              size={18}
              className="text-orange transition-transform group-hover:rotate-45"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
