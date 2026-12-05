"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Mail,
  MessageCircle,
  Briefcase,
  MapPin,
  Clock,
  ArrowUpRight,
  Navigation,
} from "lucide-react";
import { site } from "@/lib/site";
import { Reveal, SpotlightCard } from "./ui";
import JessyRobot from "./JessyRobot";
import { PhotoCard } from "./Photos";
import { photos } from "@/lib/photos";

/** Opent de chat met Jessy (ChatWidget luistert naar dit event) */
export const openJessy = () => window.dispatchEvent(new Event("jessy:open"));

export function ContactHero() {
  return (
    <section className="relative pt-36 pb-14 md:pt-44">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="eyebrow"
          >
            {"// Contact"}
          </motion.p>
          <h1 className="mt-5 max-w-4xl text-[2.3rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Laten we
            </motion.span>
            <motion.span
              className="text-gradient block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.15,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              kennismaken.
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-muted"
          >
            Een vraag over onze diensten, een project of werken bij Codeclan?
            Kies wat het beste bij je past. Je praat altijd met een mens.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm lg:max-w-none"
        >
          <PhotoCard
            photo={photos.beursteam}
            priority
            className="aspect-[4/5] shadow-2xl shadow-black/40"
            position="50% 35%"
            sizes="(min-width: 1024px) 35vw, 90vw"
          />
        </motion.div>
      </div>
    </section>
  );
}

export function ContactOptions() {
  const card = "group flex h-full flex-col p-7";
  return (
    <section className="pb-8">
      <div className="container-page grid gap-5 md:grid-cols-3">
        <Reveal>
          <a href={`mailto:${site.email}`} className="block h-full">
            <SpotlightCard className={card}>
              <Mail size={24} className="text-orange" />
              <h2 className="mt-6 text-xl font-semibold">Mail ons</h2>
              <p className="mt-2 text-sm text-muted">
                We reageren binnen één werkdag.
              </p>
              <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-orange">
                {site.email}
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </span>
            </SpotlightCard>
          </a>
        </Reveal>
        <Reveal delay={0.06}>
          <button onClick={openJessy} className="block h-full w-full text-left">
            <SpotlightCard className={card}>
              <span className="-ml-1 -mt-1 block">
                <JessyRobot size={34} />
              </span>
              <h2 className="mt-5 text-xl font-semibold">Chat met Jessy</h2>
              <p className="mt-2 text-sm text-muted">
                Onze robot beantwoordt direct je vragen over diensten en
                vacatures.
              </p>
              <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-orange">
                Start de chat
                <MessageCircle
                  size={16}
                  className="transition-transform duration-300 group-hover:-rotate-12"
                />
              </span>
            </SpotlightCard>
          </button>
        </Reveal>
        <Reveal delay={0.12}>
          <Link href="/vacatures" className="block h-full">
            <SpotlightCard className={card}>
              <Briefcase size={24} className="text-orange" />
              <h2 className="mt-6 text-xl font-semibold">
                Werken bij Codeclan
              </h2>
              <p className="mt-2 text-sm text-muted">
                Bekijk de vacatures of stuur een open sollicitatie.
              </p>
              <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-orange">
                Naar de vacatures
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </span>
            </SpotlightCard>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function Offices() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">{"// Kantoren"}</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            Kom langs voor koffie.
          </h2>
        </Reveal>
        <Reveal>
          <PhotoCard
            photo={photos.diner}
            parallax
            className="mt-12 aspect-[16/10] md:aspect-[21/9]"
            sizes="100vw"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {site.offices.map((o, i) => {
            const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `Codeclan ${o.street} ${o.zip} ${o.city}`,
            )}`;
            return (
              <Reveal key={o.city} delay={i * 0.08}>
                <SpotlightCard className="group relative h-full overflow-hidden p-8">
                  {/* subtiel raster als "kaart" */}
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(232,239,238,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(232,239,238,0.05)_1px,transparent_1px)] bg-[size:28px_28px] opacity-60 transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                  <span className="absolute right-8 top-8 flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-40" />
                    <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-ink bg-orange" />
                  </span>
                  <div className="relative">
                    <MapPin size={22} className="text-orange" />
                    <h3 className="mt-6 text-3xl font-semibold tracking-tight">
                      {o.city}
                    </h3>
                    <p className="mt-3 text-lg text-text/85">
                      {o.street}
                      <br />
                      {o.zip} {o.city}
                    </p>
                    <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                      <Clock size={15} /> Maandag t/m vrijdag, 9:00 – 17:00
                    </p>
                    <a
                      href={maps}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost mt-8"
                    >
                      Route plannen <Navigation size={15} />
                    </a>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
        <Reveal>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted">
            <span>Volg ons:</span>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-text/85 hover:text-orange"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-text/85 hover:text-orange"
            >
              Instagram <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
