"use client";

import { Code2, Users, UserCheck, Compass, ArrowUpRight, Check } from "lucide-react";
import { Reveal, SectionHead, SpotlightCard } from "./ui";
import { services as serviceData } from "@/lib/services";

const services = [
  {
    icon: Code2,
    tag: "Van idee tot beheer",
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
    <section id="diensten" className="relative py-16 md:py-24 lg:py-36">
      <div className="container-page">
        <SectionHead
          eyebrow="// Wat we doen"
          title={
            <>
              <span className="inline-block">Wij bouwen het voor je.</span>{" "}
              <span className="text-gradient inline-block">Of samen met je.</span>
            </>
          }
          intro="Of je nu één specialist zoekt of een complete applicatie wilt laten bouwen en beheren: je werkt altijd met dezelfde mensen en dezelfde standaard."
        />

        {/* Software groot links, de andere drie even groot onder elkaar rechts */}
        <div className="mt-14 grid gap-5 lg:grid-cols-2 lg:grid-rows-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className={`h-full ${s.big ? "lg:row-span-3" : ""}`}>
              <SpotlightCard
                className={`group flex h-full flex-col ${s.big ? "p-7 ring-1 ring-orange/25 md:p-9" : "p-6 md:px-7"}`}
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-ink/60 text-orange transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:border-orange/50">
                    <s.icon size={20} />
                  </span>
                  {!s.big && <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>}
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium sm:ml-auto ${
                      s.big ? "bg-orange/15 text-orange" : "border border-line text-muted"
                    }`}
                  >
                    {s.tag}
                  </span>
                </div>
                {s.big && <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>}
                <p className={`leading-relaxed text-muted ${s.big ? "mt-3" : "mt-4 text-[15px]"}`}>{s.text}</p>
                <ul className={s.big ? "mt-5 space-y-2" : "mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[15px]"}>
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-text/85">
                      <Check size={16} className="mt-1 shrink-0 text-teal" /> {p}
                    </li>
                  ))}
                </ul>
                {s.big && <BuildVisual />}
                <a
                  href={`/diensten/${serviceData[i].slug}`}
                  className={`mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-orange ${s.big ? "pt-7" : "pt-4"}`}
                >
                  {s.cta}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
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
    <div className="my-auto hidden pt-8 md:block">
      <div className="rounded-2xl border border-line bg-ink/50 p-5 font-mono text-[13px] leading-7">
        <p className="text-muted">$ codeclan deploy --met-beheer</p>
        {log.map((l, i) => (
          <p
            key={l.t}
            className="translate-x-0 opacity-70 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <span className={l.c}>{i === log.length - 1 ? "●" : "✓"}</span> <span className="text-text/85">{l.t}</span>
          </p>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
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
                className="h-px w-3 bg-line lg:w-6 transition-colors duration-300 group-hover:bg-teal"
                style={{ transitionDelay: `${i * 90 + 45}ms` }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
