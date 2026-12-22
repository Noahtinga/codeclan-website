"use client";

import { useState, type FormEvent } from "react";

/** Verstuurt een formulier naar een API-route en houdt bij hoe het ging */
export function useVersturen(url: string, extra?: (data: FormData) => string | null) {
  const [status, setStatus] = useState<"klaar" | "bezig" | "verstuurd" | "fout">("klaar");
  const [fout, setFout] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const probleem = extra?.(data);
    if (probleem) {
      setFout(probleem);
      setStatus("fout");
      return;
    }
    setStatus("bezig");
    setFout("");
    try {
      const res = await fetch(url, { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Versturen lukt nu even niet. Mail ons gerust op info@codeclan.nl.");
      setStatus("verstuurd");
    } catch (err) {
      setFout(err instanceof Error ? err.message : "Versturen lukt nu even niet.");
      setStatus("fout");
    }
  }

  return { status, fout, onSubmit };
}

/** Onzichtbaar veld: echte bezoekers laten het leeg, spambots vullen het in */
export const spamval = { name: "website", tabIndex: -1, autoComplete: "off", "aria-hidden": true, className: "hidden" };
