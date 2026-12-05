"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Magnetic } from "./ui";

const CODE = [
  { t: "$ codeclan init --project jouw-platform", c: "text-text" },
  { t: "✓ team samengesteld: 2 dev · 1 tester · 1 lead", c: "text-teal" },
  { t: "✓ pipeline groen · 214 tests geslaagd", c: "text-teal" },
  { t: "→ sprint 1 live in productie", c: "text-orange" },
  { t: "$ codeclan beheer --24/7", c: "text-text" },
  { t: "✓ monitoring actief, wij blijven eigenaar", c: "text-teal" },
];

function Terminal() {
  const [lines, setLines] = useState<string[]>([]);
  const [cur, setCur] = useState("");

  useEffect(() => {
    let li = 0;
    let ci = 0;
    let done: string[] = [];
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const line = CODE[li].t;
      if (ci <= line.length) {
        setCur(line.slice(0, ci));
        ci++;
        timer = setTimeout(tick, line.startsWith("$") ? 38 : 14);
      } else {
        done = [...done, line];
        setLines(done);
        setCur("");
        li++;
        ci = 0;
        if (li >= CODE.length) {
          timer = setTimeout(() => {
            li = 0;
            done = [];
            setLines([]);
            tick();
          }, 3500);
        } else timer = setTimeout(tick, 420);
      }
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  const colorOf = (t: string) => CODE.find((c) => c.t === t)?.c ?? "text-text";

  return (
    <div className="spotlight w-full max-w-lg rounded-2xl p-0 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">~/codeclan — zsh</span>
      </div>
      <div className="min-h-[220px] p-5 font-mono text-[13px] leading-7">
        {lines.map((l, i) => (
          <div key={i} className={colorOf(l)}>
            {l}
          </div>
        ))}
        <div className={colorOf(CODE[lines.length]?.t ?? "")}>
          {cur}
          <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-orange" />
        </div>
      </div>
    </div>
  );
}

const words = ["Wij", "bouwen", "software."];
const words2 = ["En", "de", "teams", "die", "het", "maken."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const termY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-center pt-28 pb-16">
      <div className="container-page grid w-full items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ y, opacity, scale }}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="eyebrow inline-flex items-center gap-2 rounded-full border border-line bg-deep/50 px-3 py-1.5 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            Software · Team as a Service · Detachering · Consultancy
          </motion.p>

          <h1 className="mt-7 text-[2.3rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block">
              {words.map((w, i) => (
                <motion.span
                  key={w}
                  className={`mr-[0.25em] inline-block ${w === "software." ? "text-gradient" : ""}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <span className="block text-muted">
              {words2.map((w, i) => (
                <motion.span
                  key={w + i}
                  className="mr-[0.25em] inline-block"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted"
          >
            Van één senior developer tot een compleet team dat jouw applicatie bouwt én beheert. Codeclan levert.
            Voor overheid, finance, energie en onderwijs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Magnetic>
              <a href="#contact" className="btn-primary">
                Ik zoek IT-capaciteit <ArrowRight size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#werken-bij" className="btn-ghost">
                Ik wil bij Codeclan werken
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: termY }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden justify-end lg:flex"
        >
          <Terminal />
        </motion.div>
      </div>

      <motion.a
        href="#diensten"
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted md:flex"
      >
        scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
