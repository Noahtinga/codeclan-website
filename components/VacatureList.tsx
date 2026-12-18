"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MapPin, Clock, Search, Wallet } from "lucide-react";
import { vacatures, categories, type Category } from "@/lib/vacatures";
import { SpotlightCard } from "./ui";

export default function VacatureList() {
  const [cat, setCat] = useState<"Alle" | Category>("Alle");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return vacatures.filter(
      (v) =>
        (cat === "Alle" || v.category === cat) &&
        (!term || [v.title, v.short, ...v.stack].join(" ").toLowerCase().includes(term))
    );
  }, [cat, q]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const count = c === "Alle" ? vacatures.length : vacatures.filter((v) => v.category === c).length;
            const active = cat === c;
            return (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`relative rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                  active ? "border-orange text-ink" : "border-line text-text/80 hover:border-orange/50 hover:text-text"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="vac-chip"
                    className="absolute inset-0 rounded-full bg-orange"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">
                  {c} <span className={active ? "text-ink/60" : "text-muted"}>{count}</span>
                </span>
              </button>
            );
          })}
        </div>
        <label className="relative block md:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Zoek op rol of techniek"
            className="w-full rounded-full border border-line bg-ink/50 py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-orange"
          />
        </label>
      </div>

      <motion.div layout className="mt-10 grid gap-4">
        <AnimatePresence mode="popLayout">
          {list.map((v) => (
            <motion.div
              key={v.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/vacatures/${v.slug}`} className="block">
                <SpotlightCard tilt={false} className="group grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                      <span className="text-orange">{v.category}</span>
                      <span className="text-muted">·</span>
                      <span className="text-teal">{v.level}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-orange">
                      {v.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-muted">{v.short}</p>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text/80">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={15} className="text-muted" /> {v.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={15} className="text-muted" /> {v.hours}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Wallet size={15} className="text-muted" /> {v.salary}
                      </span>
                    </div>
                  </div>
                  <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-line text-orange transition-all duration-300 group-hover:border-orange group-hover:bg-orange md:static md:h-12 md:w-12 group-hover:text-ink">
                    <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </SpotlightCard>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
        {list.length === 0 && (
          <p className="rounded-2xl border border-line p-8 text-center text-muted">
            Geen vacature gevonden. Stuur gerust een open sollicitatie!
          </p>
        )}
      </motion.div>
    </div>
  );
}
