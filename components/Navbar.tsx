"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { nav } from "@/lib/site";
import { services } from "@/lib/services";
import { icons } from "./ServicePage";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Codeclan home">
      {/* Bovenste deel van het logo-bestand: de robots in de oranje cirkel */}
      <span className="relative block h-10 w-10 overflow-hidden transition-transform duration-500 group-hover:rotate-[360deg]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/codeclan-wit.png" alt="" className="absolute left-0 top-0 w-10" />
      </span>
      <span className="text-lg font-bold tracking-tight">
        code<span className="text-orange">clan</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 400 && y > last);
      if (Math.abs(y - last) > 4) setMenu(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      animate={{ y: hidden && !open ? -100 : 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
    >
      <div
        className={`container-page flex h-16 items-center justify-between rounded-2xl transition-all duration-500 ${
          scrolled ? "border border-line bg-deep/70 backdrop-blur-xl" : "border border-transparent"
        }`}
      >
        <Logo />
        <nav className="hidden items-center whitespace-nowrap lg:flex xl:gap-1">
          {nav.map((item) =>
            item.label === "Diensten" ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setMenu(true)}
                onMouseLeave={() => setMenu(false)}
              >
                <a
                  href={item.href}
                  className="group relative flex items-center gap-1 rounded-full px-3 py-2 text-sm text-muted xl:px-4 transition-colors hover:text-text"
                  aria-expanded={menu}
                >
                  {item.label}
                  <ChevronDown size={14} className={`transition-transform duration-300 ${menu ? "rotate-180" : ""}`} />
                </a>
                <AnimatePresence>
                  {menu && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 whitespace-normal pt-3"
                    >
                      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-deep/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
                        {services.map((s) => {
                          const Icon = icons[s.icon];
                          return (
                            <Link
                              key={s.slug}
                              href={`/diensten/${s.slug}`}
                              onClick={() => setMenu(false)}
                              className="group/item flex gap-3 rounded-xl p-3 transition-colors hover:bg-ink/60"
                            >
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-orange transition-colors group-hover/item:border-orange/50">
                                <Icon size={17} />
                              </span>
                              <span>
                                <span className="block text-sm font-medium">{s.name}</span>
                                <span className="mt-0.5 block text-xs leading-snug text-muted">{s.short}</span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="group relative rounded-full px-3 py-2 text-sm text-muted xl:px-4 transition-colors hover:text-text"
              >
                {item.label}
                <span className="absolute inset-x-3 -bottom-0 xl:inset-x-4 h-px origin-left scale-x-0 bg-orange transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            )
          )}
        </nav>
        <div className="hidden whitespace-nowrap lg:block">
          <Link href="/contact" className="btn-primary !py-2.5 !text-sm">
            Plan een gesprek <ArrowUpRight size={16} />
          </Link>
        </div>
        <button
          className="rounded-full p-2 lg:hidden"
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            data-lenis-prevent
            className="container-page mt-2 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl border border-line bg-deep/95 py-4 backdrop-blur-xl lg:hidden"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 border-t border-line pt-3">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Diensten</p>
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/diensten/${s.slug}`}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-text/80"
                >
                  {s.name}
                </Link>
              ))}
            </div>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary mt-3">
              Plan een gesprek
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
