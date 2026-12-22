// /llms.txt: een korte, feitelijke samenvatting voor AI-assistenten (ChatGPT, Claude, Perplexity).
// Wordt opgebouwd uit dezelfde gegevens als de site, zodat hij nooit verouderd raakt.
import { site, siteUrl, clients, expertises } from "@/lib/site";
import { services } from "@/lib/services";
import { vacatures } from "@/lib/vacatures";
import { cases } from "@/lib/cases";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    "> Codeclan bouwt en beheert software en levert developers, testers en IT-specialisten via detachering, consultancy en Team as a Service. Alle specialisten zijn in vaste dienst, geen freelancers. Kantoren in Den Bosch en Groningen, opdrachten door heel Nederland.",
    "",
    "## Kerngegevens",
    "- 25+ grote opdrachtgevers in overheid, finance, energie en onderwijs",
    "- 100% van de specialisten in vaste dienst",
    "- 5+ jaar ervaring per specialist",
    "- Elke twee weken een Clanday: een volledige werkdag voor eigen ontwikkeling",
    `- Expertise: ${expertises.join(", ")}`,
    `- Opdrachtgevers o.a.: ${clients.map((c) => c.name).join(", ")}`,
    `- Kantoren: ${site.offices.map((o) => `${o.street}, ${o.zip} ${o.city}`).join("; ")}`,
    `- Contact: ${site.email}`,
    "",
    "## Diensten",
    ...services.map((s) => `- [${s.name}](${siteUrl}/diensten/${s.slug}): ${s.intro}`),
    "",
    "## Veelgestelde vragen",
    ...services.flatMap((s) => s.faq.map((f) => `- ${f.q} (${s.name}): ${f.a}`)),
    "",
    "## Werken bij Codeclan",
    "- Vast dienstverband, € 3.500 tot € 7.000 bruto per maand, 8,33% vakantiegeld, 4% eindejaarsuitkering, mobiliteitsbudget, thuiswerkvergoeding",
    "- Jaarlijkse Clantrip, conferenties en certificeringen",
    `- [Alle vacatures](${siteUrl}/vacatures)`,
    ...vacatures.map(
      (v) => `- [${v.title}](${siteUrl}/vacatures/${v.slug}): ${v.short} ${v.location}, ${v.hours}, ${v.salary}.`,
    ),
    "",
    "## Clan Stories",
    ...cases.map((c) => `- [${c.name}](${siteUrl}/clan-stories/${c.slug}): ${c.intro}`),
    "",
    "## Meer",
    `- [Werkwijze](${siteUrl}/werkwijze)`,
    `- [Team](${siteUrl}/team)`,
    `- [Contact](${siteUrl}/contact)`,
    `- Zusterbedrijf voor DevOps, analyse en architectuur: [LGITS](${site.lgits})`,
    `- [LinkedIn](${site.linkedin}), [Instagram](${site.instagram})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
