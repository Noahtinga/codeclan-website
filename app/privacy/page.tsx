import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacyverklaring | Codeclan",
  description:
    "Welke persoonsgegevens Codeclan verwerkt via codeclan.nl, waarom, hoe lang we ze bewaren en welke rechten je hebt.",
  path: "/privacy",
});

// Datum van de laatste inhoudelijke wijziging
const BIJGEWERKT = "22 december 2026";

function Blok({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-semibold tracking-tight md:text-2xl">{titel}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-muted [&_strong]:font-medium [&_strong]:text-text [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="relative z-10">
        <section className="pt-28 pb-10 md:pt-44">
          <div className="container-page">
            <Reveal>
              <p className="eyebrow">{"// Privacy"}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 max-w-4xl text-[2.3rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl">
                Privacyverklaring
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Laat je via deze website je gegevens achter, dan ga je ervan uit dat we daar zorgvuldig mee omgaan. Dat
                doen we. Hier lees je precies wat we verzamelen, waarom en hoe lang.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-16 lg:pb-28">
          <div className="container-page">
            <div className="max-w-3xl">
              <Blok titel="Wie zijn wij?">
                <p>{site.legalName} is verantwoordelijk voor de verwerking van persoonsgegevens via codeclan.nl.</p>
                <ul>
                  {site.offices.map((o) => (
                    <li key={o.city}>
                      {o.street}, {o.zip} {o.city}
                    </li>
                  ))}
                  <li>
                    E-mail:{" "}
                    <a href={`mailto:${site.email}`} className="text-orange hover:underline">
                      {site.email}
                    </a>
                  </li>
                  {site.kvk && <li>KvK-nummer: {site.kvk}</li>}
                </ul>
              </Blok>

              <Blok titel="Welke gegevens verwerken we, en waarom?">
                <p>
                  <strong>Contactformulier.</strong> Je naam, bedrijf, e-mailadres, het onderwerp en je bericht. We
                  gebruiken die om je vraag te beantwoorden en, als je dat wilt, een gesprek of voorstel te plannen. De
                  grondslag is ons gerechtvaardigd belang om op vragen te reageren, en het voorbereiden van een
                  eventuele overeenkomst.
                </p>
                <p>
                  <strong>Solliciteren.</strong> Je naam, telefoonnummer, e-mailadres, eventueel je LinkedIn-profiel en
                  motivatie, en je cv. We gebruiken die alleen om je sollicitatie te beoordelen en contact met je op te
                  nemen. De grondslag is het voorbereiden van een mogelijke arbeidsovereenkomst.
                </p>
                <p>
                  <strong>Bezoek aan de website.</strong> Onze hostingpartij registreert technische gegevens zoals je
                  IP-adres, het tijdstip en de opgevraagde pagina. Dat is nodig om de site veilig en bereikbaar te
                  houden. Om misbruik van de formulieren tegen te gaan houden we je IP-adres na het versturen kort bij,
                  hooguit tien minuten.
                </p>
                <p>We vragen nooit om bijzondere persoonsgegevens. Zet die dus ook liever niet in je bericht of cv.</p>
              </Blok>

              <Blok titel="Cookies en tracking">
                <p>
                  Deze website plaatst geen cookies en gebruikt geen analyse- of advertentietools. We volgen je niet
                  over andere websites. Bij de korte programmeervraag op de vacaturepagina&apos;s onthoudt je browser
                  alleen tijdens je bezoek dat je die al hebt beantwoord. Die informatie verlaat je apparaat niet.
                </p>
              </Blok>

              <Blok titel="Hoe lang bewaren we je gegevens?">
                <ul>
                  <li>
                    <strong>Contactaanvragen:</strong> zolang dat nodig is om je vraag af te handelen en een eventuele
                    samenwerking op te volgen, en uiterlijk twee jaar na het laatste contact.
                  </li>
                  <li>
                    <strong>Sollicitaties:</strong> tot vier weken na afloop van de sollicitatieprocedure. Met jouw
                    toestemming bewaren we je gegevens langer, maximaal een jaar, zodat we je kunnen benaderen voor een
                    passende rol.
                  </li>
                  <li>
                    <strong>Technische gegevens van websitebezoek:</strong> enkele dagen, voor beveiliging en het
                    oplossen van storingen.
                  </li>
                </ul>
              </Blok>

              <Blok titel="Met wie delen we je gegevens?">
                <p>
                  We verkopen je gegevens nooit en delen ze niet met andere partijen voor hun eigen doeleinden. Voor het
                  draaien van de website en ons klant- en kandidatensysteem werken we met verwerkers, met wie we
                  afspraken hebben over beveiliging en vertrouwelijkheid:
                </p>
                <ul>
                  <li>
                    <strong>Vercel:</strong> hosting van de website
                  </li>
                  <li>
                    <strong>Supabase:</strong> opslag van ons klant- en kandidatensysteem, waar formulieren en cv&apos;s
                    in terechtkomen
                  </li>
                  <li>
                    <strong>Google Workspace:</strong> onze e-mail
                  </li>
                </ul>
                <p>
                  Sommige van deze partijen verwerken gegevens ook buiten de Europese Unie. Dat gebeurt alleen met
                  passende waarborgen, zoals de standaardcontractbepalingen van de Europese Commissie of het EU-VS Data
                  Privacy Framework. Alleen collega&apos;s die het nodig hebben voor hun werk kunnen bij je gegevens, en
                  ons systeem is beveiligd met tweestapsverificatie.
                </p>
              </Blok>

              <Blok titel="Jouw rechten">
                <p>Je hebt het recht om:</p>
                <ul>
                  <li>je gegevens in te zien</li>
                  <li>onjuiste gegevens te laten corrigeren</li>
                  <li>je gegevens te laten verwijderen</li>
                  <li>bezwaar te maken tegen het gebruik ervan, of het gebruik te laten beperken</li>
                  <li>je gegevens in een gangbaar bestand te ontvangen</li>
                  <li>gegeven toestemming in te trekken</li>
                </ul>
                <p>
                  Mail daarvoor naar{" "}
                  <a href={`mailto:${site.email}`} className="text-orange hover:underline">
                    {site.email}
                  </a>
                  . We reageren binnen een maand. Ben je niet tevreden over hoe we met je gegevens omgaan, dan kun je
                  een klacht indienen bij de{" "}
                  <a
                    href="https://autoriteitpersoonsgegevens.nl"
                    target="_blank"
                    rel="noreferrer"
                    className="text-orange hover:underline"
                  >
                    Autoriteit Persoonsgegevens
                  </a>
                  . We horen het natuurlijk liever eerst zelf.
                </p>
              </Blok>

              <Blok titel="Wijzigingen">
                <p>
                  We passen deze verklaring aan als er iets verandert in hoe we met gegevens omgaan. De laatste versie
                  staat altijd op deze pagina. Laatst bijgewerkt op {BIJGEWERKT}.
                </p>
                <p>
                  Terug naar{" "}
                  <Link href="/" className="text-orange hover:underline">
                    de homepage
                  </Link>
                  .
                </p>
              </Blok>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
