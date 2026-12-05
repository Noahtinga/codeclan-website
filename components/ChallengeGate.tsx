"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, RefreshCw, X, ArrowRight, Lightbulb } from "lucide-react";
import { tracks, trackForVacature } from "@/lib/challenges";

const letters = ["A", "B", "C", "D"];
const storeKey = (slug: string) => `codeclan-challenge-${slug}`;

/**
 * Toont eerst een mini-challenge. Pas als die is opgelost, verschijnt het sollicitatieformulier (children).
 * Vacatures zonder challenge (stages) tonen direct het formulier.
 */
export default function ChallengeGate({ slug, children }: { slug: string; children: ReactNode }) {
  const track = trackForVacature[slug];
  const [idx, setIdx] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [wrong, setWrong] = useState<number[]>([]);

  // Willekeurige vraag pas na het laden kiezen (voorkomt verschil tussen server en browser)
  useEffect(() => {
    if (!track) return;
    let done = false;
    try {
      done = sessionStorage.getItem(storeKey(slug)) === "1";
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (done) setUnlocked(true);
    setIdx(Math.floor(Math.random() * tracks[track].items.length));
  }, [slug, track]);

  if (!track || unlocked) return <>{children}</>;

  const t = tracks[track];
  if (idx === null) return <div className="min-h-[420px] rounded-3xl border border-line bg-ink/50" />;
  const c = t.items[idx];

  const pick = (i: number) => {
    if (solved || wrong.includes(i)) return;
    if (i === c.answer) {
      setSolved(true);
      try {
        sessionStorage.setItem(storeKey(slug), "1");
      } catch {}
    } else setWrong((w) => [...w, i]);
  };

  const another = () => {
    const n = t.items.length;
    setIdx((cur) => ((cur ?? 0) + 1 + Math.floor(Math.random() * (n - 1))) % n);
    setWrong([]);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-ink/60">
      {/* venster-balk zoals een editor */}
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 font-mono text-xs text-muted">{t.label.toLowerCase().replace(" ", "-")}.md</span>
        </div>
        {!solved && (
          <button
            type="button"
            onClick={another}
            aria-label="Andere vraag"
            className="flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-orange"
          >
            <RefreshCw size={13} /> <span className="hidden sm:inline">andere vraag</span>
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="p-6 md:p-7"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-orange">
            {t.label} · {c.title}
          </p>
          <p className="mt-3 text-lg font-medium leading-snug">{c.question}</p>

          {c.code && (
            <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-2xl border border-line bg-deep/80 p-4 font-mono text-[12px] md:whitespace-pre md:text-[13px] leading-relaxed text-teal/90">
              <code>{c.code}</code>
            </pre>
          )}

          <div className="mt-5 grid gap-2.5">
            {c.options.map((o, i) => {
              const isWrong = wrong.includes(i);
              const isRight = solved && i === c.answer;
              return (
                <motion.button
                  key={o}
                  type="button"
                  onClick={() => pick(i)}
                  disabled={solved || isWrong}
                  animate={isWrong ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                    isRight
                      ? "border-teal/60 bg-teal/10 text-text"
                      : isWrong
                        ? "border-red-400/30 bg-red-400/5 text-muted line-through decoration-red-400/50"
                        : solved
                          ? "border-line text-muted/70"
                          : "border-line text-text/90 hover:border-orange/50 hover:bg-deep/60"
                  }`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg border font-mono text-[11px] ${
                      isRight ? "border-teal bg-teal text-ink" : isWrong ? "border-red-400/40 text-red-300" : "border-line text-muted"
                    }`}
                  >
                    {isRight ? <Check size={13} /> : isWrong ? <X size={13} /> : letters[i]}
                  </span>
                  <span className="pt-0.5">{o}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {!solved && wrong.length > 0 && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 flex items-start gap-2 text-sm text-muted"
              >
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-orange" />
                {wrong.length >= 2 ? <span>Tip: {c.explain}</span> : <span>Net niet. Probeer het nog eens.</span>}
              </motion.p>
            )}
          </AnimatePresence>

          {solved && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
              <div className="rounded-2xl border border-teal/40 bg-teal/10 p-4 text-sm leading-relaxed">
                <p className="font-semibold text-teal">{wrong.length === 0 ? "In één keer goed!" : "Opgelost!"}</p>
                <p className="mt-1 text-text/85">{c.explain}</p>
              </div>
              <button type="button" onClick={() => setUnlocked(true)} className="btn-primary mt-5 w-full justify-center">
                Door naar je sollicitatie <ArrowRight size={18} />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {!solved && (
        <div className="border-t border-line px-6 py-3.5 text-center md:px-7">
          <button
            type="button"
            onClick={() => setUnlocked(true)}
            className="text-xs text-muted underline decoration-line underline-offset-4 transition-colors hover:text-text hover:decoration-orange"
          >
            Geen tijd? Liever direct solliciteren
          </button>
        </div>
      )}
    </div>
  );
}

/** Korte zin voor naast het formulier, alleen bij vacatures met een challenge */
export function hasChallenge(slug: string) {
  return Boolean(trackForVacature[slug]);
}
