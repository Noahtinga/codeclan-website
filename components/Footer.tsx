import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink/80 backdrop-blur">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">
            Developers & testers met passie voor techniek. Software, teams en IT-experts.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Menu</p>
          <ul className="mt-4 space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-text/80 transition-colors hover:text-orange">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Volg ons</p>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="text-text/80 hover:text-orange">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="text-text/80 hover:text-orange">
                Instagram
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="text-text/80 hover:text-orange">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Zusterbedrijf</p>
          <a href={site.lgits} target="_blank" rel="noreferrer" className="group mt-4 inline-flex items-center gap-2 opacity-80 transition-opacity hover:opacity-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/lgits-wit.png" alt="LGITS" className="h-4 w-auto" />
            <ArrowUpRight size={14} className="text-muted transition-transform group-hover:rotate-45 group-hover:text-orange" />
          </a>
          <p className="mt-3 max-w-[16rem] text-muted">Voor DevOps, analyse en architectuur.</p>
        </div>
      </div>
      <div className="container-page flex justify-between border-t border-line py-6 font-mono text-xs text-muted">
        <span>© {new Date().getFullYear()} Codeclan</span>
        <span>join the clan, driven by passion</span>
      </div>
    </footer>
  );
}
