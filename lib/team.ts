// Het team als Codeclan-robotjes. Kenmerken afgeleid van de teamfoto's op de huidige codeclan.nl
// (december 2026) en door Codeclan te controleren. De foto's zelf worden niet gepubliceerd.

export type Hair = "kort" | "opgeschoren" | "krul" | "halflang" | "lang" | "staart" | "kaal" | "pet";
export type Beard = "geen" | "stoppel" | "kort" | "vol" | "sik";
export type HairColor = "blond" | "donkerblond" | "bruin" | "donkerbruin" | "zwart" | "rood" | "grijs";
export type Group = "Management" | "Development" | "Test";

export type Member = {
  name: string;
  role: string;
  group: Group;
  hair: Hair;
  hairColor: HairColor;
  beard: Beard;
  beardColor?: HairColor; // standaard gelijk aan haarkleur
  glasses?: boolean;
  kind?: "hond";
  check?: boolean; // geen foto beschikbaar: kenmerken nog aanvullen
};

export const hairColors: Record<HairColor, string> = {
  blond: "#E3C07A",
  donkerblond: "#B08A52",
  bruin: "#7A5434",
  donkerbruin: "#46301F",
  zwart: "#1F1A17",
  rood: "#C8632E",
  grijs: "#A7AEB1",
};

export const team: Member[] = [
  { name: "Robert", role: "CEO", group: "Management", hair: "krul", hairColor: "donkerbruin", beard: "geen" },
  { name: "Coen", role: "CTO", group: "Management", hair: "kort", hairColor: "donkerblond", beard: "geen", glasses: true },
  { name: "Jessy", role: "Business Manager", group: "Management", hair: "opgeschoren", hairColor: "donkerbruin", beard: "stoppel" },
  { name: "Noah", role: "Business Manager", group: "Management", hair: "opgeschoren", hairColor: "bruin", beard: "geen" },
  { name: "Cody", role: "Chief Happiness Officer", group: "Management", hair: "kaal", hairColor: "blond", beard: "geen", kind: "hond" },

  { name: "Jared", role: "Architect", group: "Development", hair: "kort", hairColor: "bruin", beard: "geen", check: true },
  { name: "Stefan", role: "Software Engineer", group: "Development", hair: "kaal", hairColor: "bruin", beard: "stoppel" },
  { name: "Obe", role: "Developer", group: "Development", hair: "kort", hairColor: "bruin", beard: "geen" },
  { name: "Sander", role: "Developer", group: "Development", hair: "kort", hairColor: "bruin", beard: "stoppel" },
  { name: "Rik", role: "Developer", group: "Development", hair: "halflang", hairColor: "blond", beard: "geen" },
  { name: "Rick", role: "Developer", group: "Development", hair: "kort", hairColor: "donkerblond", beard: "sik" },
  { name: "Thijs", role: "Developer", group: "Development", hair: "kort", hairColor: "donkerblond", beard: "kort" },
  { name: "Kelvin", role: "Developer", group: "Development", hair: "opgeschoren", hairColor: "donkerbruin", beard: "kort" },
  { name: "Gerwim", role: "Developer", group: "Development", hair: "krul", hairColor: "donkerbruin", beard: "kort", glasses: true },
  { name: "Ton", role: "Developer", group: "Development", hair: "kort", hairColor: "donkerblond", beard: "geen" },
  { name: "David", role: "Developer", group: "Development", hair: "krul", hairColor: "rood", beard: "geen", glasses: true },
  { name: "Marin", role: "Developer", group: "Development", hair: "kort", hairColor: "donkerblond", beard: "geen" },
  { name: "Max", role: "Developer", group: "Development", hair: "kaal", hairColor: "bruin", beard: "geen" },
  { name: "Julien", role: "Developer", group: "Development", hair: "krul", hairColor: "zwart", beard: "stoppel", glasses: true },
  { name: "Roy", role: "Developer", group: "Development", hair: "pet", hairColor: "donkerbruin", beard: "kort" },

  { name: "Emma", role: "Test Engineer", group: "Test", hair: "lang", hairColor: "donkerblond", beard: "geen" },
  { name: "Eveline", role: "Test Engineer", group: "Test", hair: "staart", hairColor: "donkerbruin", beard: "geen" },
  { name: "Mark", role: "Test Engineer", group: "Test", hair: "kort", hairColor: "blond", beard: "geen" },
  { name: "Jan-Pier", role: "Test Engineer", group: "Test", hair: "kort", hairColor: "grijs", beard: "vol", glasses: true },
  { name: "Jelle", role: "Test Engineer", group: "Test", hair: "kaal", hairColor: "donkerblond", beard: "kort" },
  { name: "Sebastiaan", role: "Test Engineer", group: "Test", hair: "pet", hairColor: "donkerbruin", beard: "vol", glasses: true },
];

export const groups: ("Iedereen" | Group)[] = ["Iedereen", "Management", "Development", "Test"];

/** Volgorde op de pagina: collega's op alfabet, het MT onderaan in vaste volgorde. */
export const orderedTeam: Member[] = [
  ...team.filter((m) => m.group !== "Management").sort((a, b) => a.name.localeCompare(b.name, "nl")),
  ...["Robert", "Coen", "Jessy", "Noah", "Cody"].map((n) => team.find((m) => m.name === n)!),
];
