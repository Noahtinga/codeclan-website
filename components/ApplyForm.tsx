"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Send, Upload, FileText, X } from "lucide-react";
import { Magnetic } from "./ui";
import { spamval, useVersturen } from "./useVersturen";

const cls =
  "peer w-full rounded-2xl border border-line bg-ink/50 px-4 pb-2.5 pt-6 text-text outline-none transition-colors placeholder-transparent focus:border-orange";

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="relative block">
      <input name={name} type={type} placeholder={label} required={required} className={cls} />
      <span className="pointer-events-none absolute left-4 top-2 text-xs text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-orange">
        {label}
        {required && " *"}
      </span>
    </label>
  );
}

/** Sollicitatieformulier: komt als kandidaat met cv in de CRM */
export default function ApplyForm({ vacature }: { vacature: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [drag, setDrag] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const { status, fout, onSubmit } = useVersturen("/api/sollicitatie", (data) => {
    if (!file) return "Voeg je cv toe (pdf of Word).";
    if (file.size > 4 * 1024 * 1024) return "Je cv is te groot (maximaal 4 MB).";
    data.set("cv", file);
    return null;
  });

  if (status === "verstuurd")
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-teal/40 bg-teal/10 p-8"
      >
        <p className="text-xl font-semibold">Bedankt voor je sollicitatie!</p>
        <p className="mt-2 text-muted">
          We hebben je gegevens en cv ontvangen. Binnen een paar werkdagen nemen we contact op voor een kop koffie.
        </p>
      </motion.div>
    );

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <input type="hidden" name="vacature" value={vacature} />
      <input {...spamval} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Naam" name="naam" required />
        <Field label="Telefoon" name="telefoon" type="tel" required />
      </div>
      <Field label="E-mail" name="email" type="email" required />
      <Field label="LinkedIn-profiel (optioneel)" name="linkedin" type="url" />
      <label className="relative block">
        <textarea name="motivatie" rows={4} placeholder="Motivatie" className={`${cls} resize-none`} />
        <span className="pointer-events-none absolute left-4 top-2 text-xs text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-orange">
          Waarom Codeclan? (optioneel)
        </span>
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
        }}
        onClick={() => input.current?.click()}
        className={`flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed p-5 transition-colors ${
          drag ? "border-orange bg-orange/10" : "border-line bg-ink/40 hover:border-orange/50"
        }`}
      >
        <input
          ref={input}
          type="file"
          name="cv"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line text-orange">
          {file ? <FileText size={20} /> : <Upload size={20} />}
        </span>
        {file ? (
          <span className="flex flex-1 items-center justify-between gap-2 text-sm">
            <span className="truncate">{file.name}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
              }}
              className="rounded-full p-1 text-muted hover:text-text"
              aria-label="CV verwijderen"
            >
              <X size={16} />
            </button>
          </span>
        ) : (
          <span className="text-sm">
            <span className="font-medium">
              <span className="pointer-coarse:hidden">Sleep je cv hierheen</span>
              <span className="hidden pointer-coarse:inline">Voeg je cv toe *</span>
            </span>
            <span className="block text-muted">
              <span className="pointer-coarse:hidden">of klik om te kiezen (pdf of Word) *</span>
              <span className="hidden pointer-coarse:inline">Pdf of Word</span>
            </span>
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Magnetic>
          <button type="submit" disabled={status === "bezig"} className="btn-primary disabled:opacity-60">
            {status === "bezig" ? "Bezig met versturen…" : "Verstuur sollicitatie"} <Send size={16} />
          </button>
        </Magnetic>
        {status === "fout" ? (
          <p role="alert" className="text-sm text-orange">
            {fout}
          </p>
        ) : (
          <p className="text-xs text-muted">
            Geen ingewikkelde procedure: we nemen contact op voor een kop koffie. Wat we met je gegevens en cv doen, lees je
            in onze{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-orange">
              privacyverklaring
            </Link>
            .
          </p>
        )}
      </div>
    </form>
  );
}
