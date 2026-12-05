"use client";

import {
  Code2,
  Users,
  UserCheck,
  Compass,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { Reveal, SectionHead, SpotlightCard } from "./ui";
import { services as serviceData } from "@/lib/services";

const services = [
  {
    icon: Code2,
    tag: "Onze focus",
    title: "Software bouwen & beheren",
    text: "Wij ontwerpen, bouwen en beheren maatwerkapplicaties. Eén aanspreekpunt, een vast team en wij blijven eigenaar van de kwaliteit, ook na livegang.",
    points: [
      "Maatwerk web- en backendsystemen",
      "Testautomatisering en CI/CD",
      "Beheer, monitoring en doorontwikkeling",
    ],
    cta: "Software laten bouwen",
    big: true,
  },
  {
    icon: Users,
    tag: "Flexibel opschalen",
    title: "Team as a Service",
    text: "Een compleet, op elkaar ingespeeld team dat binnen weken levert. Developers, testers en een lead, per sprint op te schalen.",
    points: ["Start binnen weken", "Geen wervingstraject"],
    cta: "Team samenstellen",
  },
  {
    icon: UserCheck,
    tag: "Direct inzetbaar",
    title: "Detachering",
    text: "Ervaren medior en senior developers, testers en security-specialisten die meteen meedraaien in jouw organisatie.",
    points: ["Vast in dienst bij Codeclan", "Elke twee weken een Clanday"],
    cta: "Specialist aanvragen",
  },
  {
    icon: Compass,
    tag: "Richting geven",
    title: "Consultancy",
    text: "Architectuur, IAM, security en kwaliteit van je software. Wij kijken mee, adviseren en helpen met de uitvoering.",
    points: ["Architectuur- en codereviews", "IAM en cybersecurity"],
    cta: "Advies vragen",
  },
];

export default function Services() {
  return (
    <section id="diensten" className="relative py-28 md:py-36">
      <div className="container-page">
        <SectionHead
          eyebrow="// Wat we doen"
          title={
            <>
              Vier manieren om samen te werken.{" "}
              <span className="text-gradient">Eén clan.</span>
            </>
          }
          intro="Of je nu één specialist zoekt of een complete applicatie wilt laten bouwen en beheren: je werkt altijd met dezelfde mensen en dezelfde standaard."
        />

        {/* Bento-raster: groot blok links, breed blok rechtsboven, twee kleine eronder. Samen één rechthoek. */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const wide = i === 1;
            const span = s.big
              ? "md:col-span-2 lg:row-span-2"
              : wide
                ? "md:col-span-2"
                : "";
            return (
              <Reveal
                key={s.title}
                delay={i * 0.08}
                className={`h-full ${span}`}
              >
                <SpotlightCard
                  className={`group flex h-full flex-col p-7 ${s.big ? "min-h-[460px] ring-1 ring-orange/25 md:p-9" : ""}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-ink/60 text-orange transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-orange/50">
                      <s.icon size={22} />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
                        s.big
                          ? "bg-orange/15 text-orange"
                          : "border border-line text-muted"
                      }`}
                    >
                      {s.tag}
                    </span>
                  </div>
                  <div
                    className={
                      wide
                        ? "mt-6 grid gap-6 sm:grid-cols-[1.3fr_1fr] sm:items-end"
                        : ""
                    }
                  >
                    <div>
                      <h3
                        className={`font-semibold tracking-tight ${
                          s.big
                            ? "mt-8 text-3xl md:text-4xl"
                            : wide
                              ? "text-2xl"
                              : "mt-8 text-xl"
                        }`}
                      >
                        {s.title}
                      </h3>
                      <p
                        className={`mt-3 leading-relaxed text-muted ${s.big ? "max-w-xl text-lg" : "text-sm"}`}
                      >
                        {s.text}
                      </p>
                      <ul
                        className={`mt-6 space-y-2 ${s.big ? "text-base" : "text-sm"}`}
                      >
                        {s.points.map((p) => (
                          <li
                            key={p}
                            className="flex items-start gap-2 text-text/85"
                          >
                            <Check
                              size={16}
                              className="mt-0.5 shrink-0 text-teal"
                            />{" "}
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {wide && <TeamVisual />}
                  </div>
                  {s.big && <BuildVisual />}
                  <a
                    href={`/diensten/${serviceData[i].slug}`}
                    className={`${s.big ? "md:mt-0" : ""} mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium text-orange`}
                  >
                    {s.cta}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Kleine "build pipeline" die oplicht als je over de grote kaart beweegt */
function BuildVisual() {
  const steps = ["plan", "build", "test", "deploy", "beheer"];
  const log = [
    { t: "build geslaagd", c: "text-teal" },
    { t: "alle tests groen", c: "text-teal" },
    { t: "live in productie", c: "text-teal" },
    { t: "monitoring en beheer actief", c: "text-orange" },
  ];
  return (
    <div className="mt-auto hidden pt-10 md:block">
      <div className="rounded-2xl border border-line bg-ink/50 p-5 font-mono text-[13px] leading-7">
        <p className="text-muted">$ codeclan deploy --met-beheer</p>
        {log.map((l, i) => (
          <p
            key={l.t}
            className="translate-x-0 opacity-70 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <span className={l.c}>{i === log.length - 1 ? "●" : "✓"}</span>{" "}
            <span className="text-text/85">{l.t}</span>
          </p>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2">
        {steps.map((st, i) => (
          <div key={st} className="flex items-center gap-2">
            <span
              className="rounded-lg border border-line bg-ink/50 px-3 py-1.5 font-mono text-xs text-muted transition-all duration-300 group-hover:border-teal/60 group-hover:text-teal"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {st}
            </span>
            {i < steps.length - 1 && (
              <span
                className="h-px w-6 bg-line transition-colors duration-300 group-hover:bg-teal"
                style={{ transitionDelay: `${i * 90 + 45}ms` }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Teamleden die bij hover uit elkaar schuiven: een team dat je kunt uitbreiden */
function TeamVisual() {
  const team = [
    { label: "FE", cls: "bg-orange text-ink" },
    { label: "BE", cls: "bg-teal text-ink" },
    { label: "QA", cls: "bg-orange-2 text-ink" },
    { label: "PO", cls: "bg-deep-2 text-text" },
  ];
  return (
    <div className="flex items-center sm:justify-end">
      {team.map((m, i) => (
        <span
          key={m.label}
          className={`-ml-3 grid h-12 w-12 place-items-center rounded-full border-2 border-deep font-mono text-xs font-semibold shadow-lg shadow-black/30 transition-all duration-500 first:ml-0 group-hover:ml-1 ${m.cls}`}
          style={{ transitionDelay: `${i * 60}ms` }}
        >
          {m.label}
        </span>
      ))}
      <span className="-ml-3 grid h-12 w-12 place-items-center rounded-full border-2 border-dashed border-line bg-ink/60 font-mono text-sm text-muted transition-all duration-500 group-hover:ml-1 group-hover:border-orange/60 group-hover:text-orange">
        +
      </span>
    </div>
  );
}
