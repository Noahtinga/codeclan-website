// Teamfoto's (public/team). Bijschriften zijn kort en feitelijk; pas ze gerust aan.
// De bestanden zijn verkleind en ontdaan van EXIF-gegevens (geen locatie online).

export type Photo = { src: string; alt: string; caption: string; w: number; h: number };

const p = (file: string, w: number, h: number, caption: string, alt: string): Photo => ({
  src: `/team/${file}.jpg`,
  w,
  h,
  caption,
  alt,
});

export const photos = {
  hardlopen: p("team-hardlopen", 1125, 1500, "Samen aan de start", "Collega's van Codeclan in teamshirts bij de start van een hardloopwedstrijd"),
  ffRennen: p("ff-rennen", 1280, 1706, "FF rennen. Mijn agents doen de rest.", "Achterkant van de Codeclan-hardloopshirts met de tekst 'FF rennen. Mijn agents doen de rest.'"),
  lunch: p("clanweek-lunch", 1599, 1066, "Samen aan tafel", "De clan lacht naar de camera aan een lange tafel op een zonnig terras"),
  diner: p("teamdiner", 2000, 1500, "Teamdiner", "Collega's van Codeclan aan een lange tafel tijdens een teamdiner"),
  villa: p("clanweek-villa", 1600, 1200, "Clanweek", "Collega's bij een zwembad tijdens een teamweek in de zon"),
  pizza: p("clanweek-pizza", 1200, 1600, "Pizza-avond", "De clan eet pizza aan een lange tafel"),
  klimmen: p("clanweek-klimmen", 1200, 1600, "Klimmen in de bergen", "Vier collega's met klimhelmen maken een selfie op een bergwand"),
  selfie: p("clanweek-selfie", 1600, 899, "Even bijpraten", "Drie collega's maken een selfie op een terras"),
  conferentie: p("conferentie-team", 1200, 1600, "Op conferentie", "Vier collega's poseren op een testconferentie"),
  aigrunn: p("aigrunn", 1200, 1600, "AIGrunn", "Collega steekt zijn duim op bij de ingang van AI-conferentie AIGrunn"),
  techorama: p("techorama", 1600, 1200, "Techorama", "De grote zaal van developerconferentie Techorama"),
  kennissessie: p("kennissessie", 1200, 1600, "Kennissessie", "Een collega geeft een technische deep dive voor de clan"),
  koken: p("kookworkshop", 1280, 1706, "Kookworkshop", "Collega's koken samen tijdens een kookworkshop"),
  oeteldonk: p("oeteldonk", 1280, 1706, "Carnaval in Oeteldonk", "Een collega proost met Codeclan-bekers tijdens carnaval in Den Bosch"),
  beursstand: p("beurs-banner", 1280, 1706, "Onze beursstand", "De Codeclan-stand met banner en zelfgebouwde arcadekast"),
  beursteam: p("beurs-team-duo", 1280, 1706, "Tot op de volgende beurs", "Twee collega's van Codeclan bij de beursstand"),
  arcadeBouw: p("arcade-bouw", 900, 1600, "De bouw", "Collega's zagen en schroeven het houten frame van de arcadekast in elkaar"),
  arcadeKast: p("arcade-kast", 900, 1600, "Het frame", "De arcadekast in aanbouw met een rode en een groene knop"),
  arcadeSpel: p("arcade-spel", 1125, 2000, "Bug of LGTM?", "De afgewerkte oranje arcadekast met het spel 'Bug or LGTM?' op het scherm"),
  pizzaPark: p("pizza-park", 1280, 721, "Pizza in het park", "De clan eet pizza in een kring op het gras"),
  terras: p("terras", 1280, 730, "Borrel", "Collega's op een zonnig terras"),
  teamindeling: p("teamindeling", 800, 600, "Teamindeling", "Een collega op een opblaasdinosaurus presenteert de teamindeling"),
  winkelwagen: p("winkelwagenrace", 800, 600, "Winkelwagenrace", "Een collega met een beker in een winkelwagen, de rest moedigt aan"),
} satisfies Record<string, Photo>;
