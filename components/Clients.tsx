import { clients } from "@/lib/site";

export default function Clients() {
  const row = [...clients, ...clients];
  return (
    <section className="relative border-y border-line bg-deep/30 py-10 backdrop-blur-sm">
      <p className="container-page mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        Onze specialisten werken o.a. bij
      </p>
      <div className="marquee-pause relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-16 pr-16">
          {row.map((c, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={`/klanten/${c.logo}.png`}
              alt={i < clients.length ? c.name : ""}
              aria-hidden={i >= clients.length}
              style={{ height: c.h }}
              className="w-auto shrink-0 opacity-35 transition-opacity duration-300 hover:opacity-80"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
