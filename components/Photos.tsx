"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { photos, type Photo } from "@/lib/photos";
import { Reveal } from "./ui";

/**
 * Foto in een afgeronde kaart, zonder bijschrift. Bij hover zoomt de foto rustig in.
 * Met `parallax` beweegt de foto binnen het kader iets mee met het scrollen.
 */
export function PhotoCard({
  photo,
  className = "",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  parallax = false,
  priority = false,
  position = "center",
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  parallax?: boolean;
  priority?: boolean;
  position?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // functie-transform: voorkomt de WAAPI-versnelling die met deze offsets een fout gaf
  const y = useTransform(scrollYProgress, (v) => `${-6 + 12 * v}%`);
  const move = parallax && !reduce;

  return (
    <figure
      ref={ref}
      className={`group relative overflow-hidden rounded-3xl border border-line bg-deep ${className}`}
    >
      <motion.div style={move ? { y, scale: 1.14 } : undefined} className="absolute inset-0">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: position }}
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
      </motion.div>
      {/* heel lichte donkere rand onderin, zodat de foto in het donkere ontwerp valt */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Homepage: de clan in beeld                                          */
/* ------------------------------------------------------------------ */

const columns: { photo: Photo; aspect: string; position?: string }[][] = [
  [
    { photo: photos.lunch, aspect: "aspect-[4/3]" },
    { photo: photos.kennissessie, aspect: "aspect-[4/5]", position: "60% 40%" },
    { photo: photos.teamindeling, aspect: "aspect-[4/3]" },
  ],
  [
    { photo: photos.hardlopen, aspect: "aspect-[4/5]" },
    { photo: photos.diner, aspect: "aspect-[4/3]" },
    { photo: photos.klimmen, aspect: "aspect-[4/5]" },
  ],
  [
    { photo: photos.villa, aspect: "aspect-[4/3]" },
    { photo: photos.oeteldonk, aspect: "aspect-[4/5]", position: "50% 30%" },
    { photo: photos.winkelwagen, aspect: "aspect-[4/3]" },
  ],
];

export function ClanLife() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // De kolommen schuiven met een klein snelheidsverschil: rustig, maar levendig
  const y0 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y1 = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const ys = [y0, y1, y2];

  return (
    <section id="de-clan" ref={ref} className="relative overflow-hidden py-24 md:py-32">
      <div className="container-page">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal>
              <p className="eyebrow">{"// De clan"}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
                Meer dan collega&apos;s.
                <br />
                <span className="text-gradient">Een clan.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">
              Achter elke opdracht zitten mensen die elkaar kennen. We leren samen op Clandays, gaan samen weg tijdens de
              Clanweek en staan samen aan de start. Dat merk je in het werk.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {columns.map((col, i) => (
            <motion.div
              key={i}
              style={reduce ? undefined : { y: ys[i] }}
              className={`flex flex-col gap-4 md:gap-5 ${i === 2 ? "hidden md:flex" : ""} ${i === 1 ? "md:-mt-10" : ""}`}
            >
              {col.map(({ photo, aspect, position }) => (
                <Reveal key={photo.src}>
                  <PhotoCard
                    photo={photo}
                    position={position}
                    className={aspect}
                    sizes="(min-width: 768px) 33vw, 50vw"
                  />
                </Reveal>
              ))}
            </motion.div>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-wrap items-center gap-4">
            <Link href="/vacatures" className="btn-ghost">
              Werken bij de clan <ArrowRight size={16} />
            </Link>
            <span className="text-sm text-muted">Developer, tester of security-specialist? We maken graag kennis.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Vacatures: foto's naast de titel                                    */
/* ------------------------------------------------------------------ */

export function VacatureHeroPhotos() {
  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-md lg:max-w-none">
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: -2 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-0 w-[78%]"
      >
        <PhotoCard photo={photos.hardlopen} priority className="aspect-[4/5] shadow-2xl shadow-black/40" sizes="(min-width: 1024px) 35vw, 80vw" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: 3 }}
        transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-0 w-[52%]"
      >
        <PhotoCard photo={photos.klimmen} className="aspect-[4/5] shadow-2xl shadow-black/50" sizes="(min-width: 1024px) 22vw, 50vw" />
      </motion.div>
    </div>
  );
}

/** Brede fotostrook die oneindig doorloopt (pauzeert bij hover) */
export function PhotoMarquee({ items }: { items: Photo[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee-pause overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <div className="animate-marquee flex w-max gap-4 pr-4" style={{ animationDuration: "90s" }}>
        {row.map((ph, i) => (
          <PhotoCard
            key={`${ph.src}-${i}`}
            photo={ph}
            className={`${ph.w > ph.h ? "w-[340px] md:w-[440px]" : "w-[220px] md:w-[280px]"} h-[260px] shrink-0 md:h-[330px]`}
            sizes="440px"
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Werkwijze: altijd blijven leren                                      */
/* ------------------------------------------------------------------ */

export function LearningPhotos() {
  const items = [photos.kennissessie, photos.conferentie, photos.aigrunn, photos.techorama];
  return (
    <section className="relative pb-24 md:pb-32">
      <div className="container-page">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">{"// Altijd blijven leren"}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
              Kennis delen <span className="text-gradient">doen we samen.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-lg leading-relaxed text-muted">
              Op Clandays geven collega&apos;s elkaar deep dives, en we gaan samen naar conferenties. Wat we daar leren,
              nemen we mee naar jouw project.
            </p>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
          {items.map((ph, i) => (
            <Reveal key={ph.src} delay={i * 0.06} className={i % 2 === 1 ? "lg:mt-10" : ""}>
              <PhotoCard photo={ph} parallax className="aspect-[3/4]" sizes="(min-width: 1024px) 25vw, 50vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Software bouwen: het verhaal van de arcadekast                      */
/* ------------------------------------------------------------------ */

export function ArcadeStory() {
  const steps = [photos.arcadeBouw, photos.arcadeKast, photos.arcadeSpel];
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <Reveal>
              <p className="eyebrow">{"// Zelf gebouwd"}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
                Van zaagbank <span className="text-gradient">tot spelcomputer.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Voor onze beursstand bouwde de clan een eigen arcadekast: van het houten frame tot het spel erin. In
                &ldquo;Bug or LGTM?&rdquo; zie je een stuk code en kies je zo snel mogelijk: zit er een bug in of is het
                goed? Bouwen doen we dus graag, en we maken het af.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-5">
            {steps.map((ph, i) => (
              <Reveal key={ph.src} delay={i * 0.08} className={i === 1 ? "mt-8" : i === 2 ? "mt-16" : ""}>
                <PhotoCard photo={ph} className="aspect-[9/16]" sizes="(min-width: 1024px) 18vw, 33vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Dienstpagina's: brede foto met boodschap                             */
/* ------------------------------------------------------------------ */

export function PhotoBand({ photo, eyebrow, title, text, position }: { photo: Photo; eyebrow: string; title: string; text: string; position?: string }) {
  return (
    <section className="relative py-12 md:py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-line">
            <PhotoCard
              photo={photo}
              parallax
              position={position}
              className="aspect-[4/5] rounded-none border-0 sm:aspect-[16/9] lg:aspect-[21/9]"
              sizes="100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent md:bg-gradient-to-r md:from-ink/90 md:via-ink/40" />
            <div className="absolute inset-x-0 bottom-0 p-7 md:inset-y-0 md:right-auto md:flex md:max-w-lg md:flex-col md:justify-end md:p-12">
              <p className="eyebrow">{eyebrow}</p>
              <h2 className="mt-3 text-2xl font-semibold leading-[1.15] tracking-tight md:text-4xl">{title}</h2>
              <p className="mt-3 text-text/80 md:text-lg">{text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export const servicePhotos: Record<string, { photo: Photo; eyebrow: string; title: string; text: string; position?: string }> = {
  detachering: {
    photo: photos.diner,
    eyebrow: "// Meer dan een specialist",
    title: "Je haalt niet één persoon binnen, maar een hele clan.",
    text: "Onze consultants staan er nooit alleen voor. Ze sparren met collega's, leren op Clandays en kennen elkaar echt.",
  },
  "team-as-a-service": {
    photo: photos.lunch,
    eyebrow: "// Een echt team",
    title: "Een team dat elkaar al kent.",
    text: "Geen losse freelancers die elkaar op dag één ontmoeten. Onze teams werken, leren en lachen al samen.",
  },
  consultancy: {
    photo: photos.conferentie,
    eyebrow: "// Altijd up-to-date",
    title: "Advies van mensen die bijblijven.",
    text: "We gaan naar conferenties en delen wat we leren. Zo krijg je advies dat past bij wat er nu speelt.",
    position: "50% 35%",
  },
};
