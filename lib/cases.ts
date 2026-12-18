// Clan Stories (op de site): wat de clan zelf bouwde en samen meemaakte.
import { photos, type Photo } from "./photos";

export type Case = {
  slug: string;
  name: string;
  label: string; // korte typering, bv. "Eigen product"
  tagline: string;
  intro: string;
  stats: { value: string; label: string }[];
  sections: { title: string; text: string }[];
  stack: string[];
  stackLabel?: string; // standaard "Gebouwd met"
  team: string[];
  logo?: string; // transparante png op lichte tegel
  photos?: Photo[];
  flow?: string[]; // stappen "zo werkt het", als er geen extra foto's zijn
};

export const cases: Case[] = [
  {
    slug: "cv-wizard",
    name: "CV Wizard",
    label: "Eigen product · AI",
    tagline: "Slimmer matchen, sneller schakelen.",
    intro:
      "De juiste opdracht vinden voor de juiste consultant kost elke dag veel tijd. Daarom bouwden we de CV Wizard: AI die vacatures leest, consultants vergelijkt en binnen seconden de beste matches toont.",
    stats: [
      { value: "70%", label: "matchscore of hoger: de consultant wordt automatisch voorgesteld" },
      { value: "Seconden", label: "van nieuwe vacature naar een overzicht met de beste matches" },
      { value: "Eigen stijl", label: "het cv wordt afgestemd op de vacature, de schrijfstijl blijft" },
    ],
    sections: [
      {
        title: "Van handmatig zoeken naar slim matchen",
        text: "Consultants beheren hun cv zelf in de CV Wizard. Komt er een vacature bij, dan haalt AI er de belangrijkste eisen, wensen en competenties uit en vergelijkt die met alle beschikbare consultants. Binnen een paar seconden staat er een overzicht van de beste matches, met matchpercentage.",
      },
      {
        title: "AI als assistent",
        text: "Bij een match van 70% of hoger wordt een consultant automatisch voorgesteld. De AI laat ook zien welke kennis of ervaring nog ontbreekt en helpt het cv te herschrijven voor de vacature, zonder dat de persoonlijke schrijfstijl verloren gaat.",
      },
      {
        title: "Minder zoeken, betere matches",
        text: "De CV Wizard bespaart tijd en maakt de selectie objectiever. Zo houden onze managers meer ruimte voor persoonlijk contact met consultants en opdrachtgevers, en komt de juiste consultant sneller op de juiste plek.",
      },
    ],
    stack: ["Java API", "Angular", "AI-matching", "Schaalbare database"],
    team: ["Coen", "Jessy", "Noah"],
    logo: "/logos/cv-wizard.png",
    flow: ["vacature binnen", "AI leest eisen en wensen", "vergelijk met alle consultants", "matches met percentage", "70% of hoger: automatisch voorgesteld"],
  },
  {
    slug: "bug-squasher",
    name: "Bug Squasher Arcade",
    label: "Clansprint · Game",
    tagline: "Code reviewen op tijd. Met knoppen.",
    intro:
      "Tijdens Clansprint 1 kreeg een groep de opdracht een game te bouwen voor conferenties en evenementen. Het werd Bug Squasher: een eigen arcadekast waarop je zo snel en precies mogelijk code reviewt en bugs opspoort.",
    stats: [
      { value: "1", label: "zelfgebouwde arcadekast, van zaagbank tot scherm" },
      { value: "2", label: "knoppen: bug of LGTM?" },
      { value: "4", label: "collega's in het team" },
    ],
    sections: [
      {
        title: "De opdracht",
        text: "Bouw iets waarmee we op beurzen laten zien wie we zijn. Na flink wat brainstormsessies lag er een idee dat precies past bij een clan van developers en testers: een game waarin je code moet reviewen.",
      },
      {
        title: "Van hout tot high score",
        text: "Het team bouwde alles zelf: het houten frame, de oranje afwerking, de grote rode en groene knop en natuurlijk het spel. Je ziet een stuk code en kiest zo snel mogelijk: zit er een bug in, of is het goed?",
      },
      {
        title: "Clansprint",
        text: "Bug Squasher ontstond in Clansprint 1, waarin de clan aan meerdere projecten werkte, zoals een CRM-systeem, gezichtsherkenning en CodeclanKluster Noord. Mooie projecten waar we veel van leerden, maar minstens zo waardevol waren de samenwerking en de gezelligheid.",
      },
    ],
    stack: ["Game-development", "Hardware", "Houtbewerking", "Code review"],
    team: ["Julien", "Mark", "Gerwim", "Obe"],
    photos: [photos.beursstand, photos.arcadeBouw, photos.arcadeKast, photos.arcadeSpel],
  },
  {
    slug: "zontrip",
    name: "Zontrip Jávea",
    label: "Teambuilding · Clantrip",
    tagline: "Een weekend zon, actie en goede vibes.",
    intro:
      "Met de hele clan richting de zon. Na een lange reisdag kwamen we aan bij onze villa in Jávea, en vanaf dat moment begon het genieten.",
    stats: [
      { value: "Jávea", label: "een villa aan de Spaanse kust als uitvalsbasis" },
      { value: "2", label: "routes op dag twee: een hike of een via ferrata" },
      { value: "1", label: "beachclub waar de heupjes los mochten" },
    ],
    sections: [
      {
        title: "Valencia",
        text: "De eerste volle dag stond in het teken van Valencia: cultuur snuiven, door de stad struinen en natuurlijk goed eten. 's Avonds ging de BBQ aan en sloten we af in een beachclub.",
      },
      {
        title: "Hike of via ferrata",
        text: "Op dag twee splitste de groep zich op. De een ging voor een mooie hike, de ander zocht de uitdaging op met een via ferrata. 's Avonds hielden we het relaxed met pizza en doken we op tijd ons bed in.",
      },
      {
        title: "Op naar de volgende",
        text: "De volgende ochtend stond de terugreis alweer op de planning. Super mooi om dit soort momenten samen met collega's te beleven. Wij kijken nu al uit naar de volgende trip.",
      },
    ],
    stackLabel: "Op het programma",
    stack: ["Valencia", "BBQ", "Beachclub", "Hike", "Via ferrata", "Pizza"],
    team: [],
    photos: [photos.villa, photos.klimmen, photos.pizza, photos.lunch],
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
