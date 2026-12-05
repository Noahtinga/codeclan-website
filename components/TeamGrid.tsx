"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { orderedTeam as team, groups } from "@/lib/team";
import TeamBot from "./TeamBot";

export default function TeamGrid() {
  const [group, setGroup] = useState<(typeof groups)[number]>("Iedereen");
  const list = group === "Iedereen" ? team : team.filter((m) => m.group === group);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter op team">
        {groups.map((g) => {
          const count = g === "Iedereen" ? team.length : team.filter((m) => m.group === g).length;
          const active = g === group;
          return (
            <button
              key={g}
              role="tab"
              aria-selected={active}
              onClick={() => setGroup(g)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                active ? "border-orange bg-orange text-ink" : "border-line text-muted hover:border-orange/50 hover:text-text"
              }`}
            >
              {g} <span className={active ? "text-ink/60" : "text-muted/70"}>{count}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <AnimatePresence mode="popLayout">
          {list.map((m, i) => (
            <motion.div
              key={m.name}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45, delay: Math.min(i, 12) * 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="group spotlight flex flex-col items-center rounded-3xl px-4 pb-6 pt-7 text-center"
            >
              <motion.div
                whileHover={{ y: -6, rotate: [0, -4, 4, 0] }}
                transition={{ duration: 0.6 }}
                className="transition-transform duration-500 group-hover:-translate-y-1"
              >
                <TeamBot m={m} size={112} delay={(i * 0.37) % 4} />
              </motion.div>
              <p className="mt-4 text-lg font-semibold tracking-tight">{m.name}</p>
              <p className="mt-0.5 text-sm text-muted">{m.role}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
