/** Canoniek adres; in Vercel eventueel overschrijven met NEXT_PUBLIC_SITE_URL */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://codeclan.nl").replace(/\/$/, "");

/**
 * Pas op true zetten (NEXT_PUBLIC_SITE_LIVE=true in Vercel) als de site echt live gaat.
 * Tot die tijd vragen we zoekmachines de site niet te indexeren.
 */
export const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export const site = {
  name: "Codeclan",
  legalName: "Codeclan", // officiële naam uit het KvK-register, bv. "Codeclan B.V."
  kvk: "", // KvK-nummer; verschijnt in de privacyverklaring zodra het is ingevuld
  email: "info@codeclan.nl",
  linkedin: "https://www.linkedin.com/company/codeclannl/",
  instagram: "https://www.instagram.com/codeclannl/",
  lgits: "https://lgits.nl",
  offices: [
    { city: "Den Bosch", street: "Veemarktkade 8", zip: "5222 AE" },
    { city: "Groningen", street: "Griffeweg 4", zip: "9724 GG" },
  ],
};

export const nav = [
  { label: "Diensten", href: "/#diensten" },
  { label: "Werkwijze", href: "/werkwijze" },
  { label: "Clan Stories", href: "/#clan-stories" },
  { label: "Team", href: "/team" },
  { label: "Werken bij", href: "/vacatures" },
  { label: "Contact", href: "/contact" },
];

// Opdrachtgevers van de huidige codeclan.nl. Logo's in /public/klanten zijn
// eenkleurig wit gemaakt (originelen in /assets/klanten-origineel).
// h = weergavehoogte in px, zodat de logo's optisch even groot ogen.
export const clients = [
  { name: "Belastingdienst", logo: "belastingdienst", h: 54 },
  { name: "Logius", logo: "logius", h: 40 },
  { name: "Gasunie", logo: "gasunie", h: 38 },
  { name: "TenneT", logo: "tennet", h: 26 },
  { name: "Politie", logo: "politie", h: 34 },
  { name: "RDW", logo: "rdw-v2", h: 36 },
  { name: "Alliander", logo: "alliander", h: 28 },
  { name: "Alfen", logo: "alfen", h: 30 },
  { name: "Rabobank", logo: "rabobank", h: 36 },
  { name: "NS", logo: "ns", h: 34 },
  { name: "UWV", logo: "uwv", h: 44 },
  { name: "TKP", logo: "tkp-v2", h: 26 },
  { name: "Ministerie van Buitenlandse Zaken", logo: "buitenlandse-zaken", h: 54 },
  { name: "Dictu", logo: "dictu", h: 54 },
  { name: "AMCS", logo: "amc", h: 30 },
  { name: "VGGM", logo: "vggm", h: 32 },
  { name: "Van Hool", logo: "vanhool", h: 34 },
  { name: "Openbaar Ministerie", logo: "om", h: 34 },
  { name: "KvK", logo: "kvk", h: 22 },
  { name: "Inspectie van het Onderwijs", logo: "onderwijs", h: 54 },
];

export const expertises = [
  "Java",
  ".NET",
  "Front-end",
  "Python",
  "Testautomatisering",
  "IAM",
  "Cybersecurity",
  "Data & AI",
  "DevOps",
  "Cloud",
  "CI/CD",
  "Scrum",
];
