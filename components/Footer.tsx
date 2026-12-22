import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink/80 backdrop-blur">
      <div className="container-page grid grid-cols-2 gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr] md:py-14">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">
            De mensen achter goede software.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-text">Menu</p>
          <ul className="mt-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-block py-1.5 text-text/80 transition-colors hover:text-orange">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-text">Volg ons</p>
          <ul className="mt-3">
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-block py-1.5 text-text/80 hover:text-orange">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="inline-block py-1.5 text-text/80 hover:text-orange">
                Instagram
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-block py-1.5 text-text/80 hover:text-orange">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-2 text-sm md:col-span-1">
          <p className="font-semibold text-text">Zusterbedrijf</p>
          <a href={site.lgits} target="_blank" rel="noreferrer" className="group mt-1.5 -mb-2.5 inline-flex items-center gap-2 py-2.5 opacity-80 transition-opacity hover:opacity-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/lgits-wit.png" alt="LGITS" className="h-4 w-auto" />
            <ArrowUpRight size={14} className="text-muted transition-transform group-hover:rotate-45 group-hover:text-orange" />
          </a>
          <p className="mt-3 max-w-[16rem] text-muted">Voor DevOps, analyse en architectuur.</p>
        </div>
      </div>
      <div className="container-page flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line py-6 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} Codeclan ·{" "}
          <Link href="/privacy" className="inline-block py-1 hover:text-orange">
            Privacy
          </Link>
        </span>
        <span>join the clan, driven by passion</span>
      </div>
    </footer>
  );
}
