"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { site } from "@/lib/site";
import { Magnetic, Reveal } from "./ui";
import { spamval, useVersturen } from "./useVersturen";

const subjects = ["Software laten bouwen", "Team as a Service", "Detachering", "Consultancy", "Werken bij Codeclan"];

export default function Contact({ defaultSubject = subjects[0] }: { defaultSubject?: string }) {
  const [subject, setSubject] = useState(defaultSubject);
  const { status, fout, onSubmit } = useVersturen("/api/contact");

  return (
    <section id="contact" className="relative py-16 md:py-24 lg:py-36">
      <div className="container-page">
        <div className="spotlight overflow-hidden rounded-[2rem] p-6 md:rounded-[2.5rem] md:p-14">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <p className="eyebrow">{"// Contact"}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
                  Laten we iets <span className="text-gradient">bouwen.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-md text-lg text-muted">
                  Een project, een vraag of zin in koffie? Laat het weten, dan hoor je binnen één werkdag van ons.
                </p>
              </Reveal>
              <div className="mt-10 space-y-5 text-sm">
                <a href={`mailto:${site.email}`} className="group -mt-2 mb-3 flex items-center gap-2 py-2 text-lg">
                  {site.email}
                  <ArrowUpRight size={18} className="text-orange transition-transform group-hover:rotate-45" />
                </a>
                <div className="grid grid-cols-2 gap-6 text-muted">
                  {site.offices.map((o) => (
                    <div key={o.city}>
                      <p className="font-medium text-text">{o.city}</p>
                      <p>{o.street}</p>
                      <p>{o.zip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <form className="space-y-5" onSubmit={onSubmit}>
              <input type="hidden" name="onderwerp" value={subject} />
              <input {...spamval} />
              <div>
                <p className="mb-3 text-sm text-muted">Waar kunnen we je mee helpen?</p>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSubject(s)}
                      className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                        subject === s
                          ? "border-orange bg-orange text-ink"
                          : "border-line text-text/80 hover:border-orange/50 hover:text-text"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Naam" name="naam" required />
                <Field label="Bedrijf" name="bedrijf" />
              </div>
              <Field label="E-mail" name="email" type="email" required />
              <Field label="Bericht" name="bericht" textarea />
              {status === "verstuurd" ? (
                <p role="status" className="rounded-2xl border border-teal/40 bg-teal/10 p-5 text-teal">
                  Bedankt! Je bericht is binnen. Je hoort binnen één werkdag van ons.
                </p>
              ) : (
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Magnetic>
                    <button type="submit" disabled={status === "bezig"} className="btn-primary disabled:opacity-60">
                      {status === "bezig" ? "Bezig met versturen…" : "Verstuur"} <Send size={16} />
                    </button>
                  </Magnetic>
                  <p className="w-full text-xs text-muted">
                    Wat we met je gegevens doen, lees je in onze{" "}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-orange">
                      privacyverklaring
                    </Link>
                    .
                  </p>
                  {status === "fout" && (
                    <p role="alert" className="text-sm text-orange">
                      {fout}
                    </p>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  textarea = false,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const cls =
    "peer w-full rounded-2xl border border-line bg-ink/50 px-4 pb-2.5 pt-6 text-text outline-none transition-colors placeholder-transparent focus:border-orange";
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} rows={4} placeholder={label} required={required} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} placeholder={label} required={required} className={cls} />
      )}
      <span className="pointer-events-none absolute left-4 top-2 text-xs text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-orange">
        {label}
        {required && " *"}
      </span>
    </label>
  );
}
