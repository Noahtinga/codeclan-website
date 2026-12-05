// Vacatures, overgenomen van de huidige codeclan.nl (december 2026).
// Later eventueel beheren vanuit de CRM.

export type Category = "Development" | "Test" | "Security" | "Stage";

export type Vacature = {
  slug: string;
  title: string;
  short: string;
  category: Category;
  level: string;
  location: string;
  hours: string;
  salary: string;
  intro: string;
  tasksIntro?: string;
  tasks: string[];
  requirements: string[];
  plus?: string[];
  offer: string[];
  stack: string[];
};

const vastAanbod = [
  "Een vast dienstverband bij Codeclan, met persoonlijke aandacht",
  "Elke twee weken een Clanday: een volledige werkdag (naar rato) voor je eigen ontwikkeling",
  "Ruimte voor opleidingen en certificeringen",
  "25 vakantiedagen, 8,33% vakantiegeld en 4% eindejaarsuitkering",
  "Maandelijks mobiliteitsbudget en thuiswerkvergoeding",
  "Telefoonbudget van € 35 netto per maand",
  "Hybride werken, opdrachten door heel Nederland",
  "Teamactiviteiten, borrels en de jaarlijkse Clanweek",
];

export const vacatures: Vacature[] = [
  {
    slug: "software-engineer",
    title: "Software Engineer",
    short: "Java, .NET, Front-end of Python: bouw mee aan software voor grote organisaties.",
    category: "Development",
    level: "Medior / Senior",
    location: "Hybride, heel Nederland",
    hours: "Full-time / Part-time",
    salary: "€ 4.000 – € 7.500 bruto p/m",
    intro:
      "Bouw je graag mooie dingen, ben je nieuwsgierig naar nieuwe technologie en werk je graag samen? Bij Codeclan werk je met Java, .NET, Front-end of Python aan uitdagende opdrachten.",
    tasksIntro: "Afhankelijk van je specialisatie werk je aan:",
    tasks: [
      "Java: applicaties en backends met Java en Spring Boot",
      ".NET: schaalbare software met C# en Microsoft-technologie",
      "Front-end: JavaScript, TypeScript, React, Angular of Vue",
      "Python: applicaties, automatisering en softwareoplossingen",
      "Je volgt de ontwikkelingen in AI, cloud en cybersecurity",
    ],
    requirements: [
      "Minimaal 5 jaar ervaring als Java-, .NET-, Front-end- of Python-developer",
      "Hbo-niveau, of mbo met een onuitputtelijke drive",
      "Nieuwsgierig naar nieuwe technieken",
      "Je denkt in oplossingen en deelt graag kennis",
      "Je werkt zelfstandig én samen",
    ],
    plus: [
      "Frameworks als Spring Boot, ASP.NET Core, React, Angular, Vue, Django of FastAPI",
      "Kennis van Azure of AWS en CI/CD",
      "Ervaring met Docker, Kubernetes of andere containertechnologie",
    ],
    offer: vastAanbod,
    stack: ["Java", ".NET", "React", "Python", "Cloud"],
  },
  {
    slug: "test-automation-engineer",
    title: "Software Tester / Test Automation Engineer",
    short: "Functioneel testen, testautomatisering of ketentesten: maak software beter.",
    category: "Test",
    level: "Medior / Senior",
    location: "Hybride, heel Nederland",
    hours: "Full-time / Part-time",
    salary: "€ 4.000 – € 7.000 bruto p/m",
    intro:
      "Ben je een kritische tester die software beter wil maken? Of je nu functioneel test, gespecialiseerd bent in testautomatisering of ervaring hebt met ketentesten: bij Codeclan krijg je ruimte om te groeien in een clan waar je geen nummer bent.",
    tasksIntro: "Afhankelijk van je specialisatie werk je aan:",
    tasks: [
      "Functioneel testen",
      "Testautomatisering met bijvoorbeeld Playwright, Cypress of Selenium",
      "API- en integratietesten",
      "Ketentesten",
      "Agile en DevOps, samen met developers",
    ],
    requirements: [
      "Minimaal 5 jaar ervaring als Software Tester, QA Engineer, Test Automation Engineer of vergelijkbaar",
      "Hbo-niveau, of mbo met een onuitputtelijke drive",
      "Ervaring met functioneel testen, API-testen, ketentesten en/of testautomatisering",
      "Kennis van testmethodieken en werken in Agile, Scrum of DevOps",
      "Je deelt kennis en wilt je blijven ontwikkelen",
    ],
    plus: [
      "Tools als Playwright, Cypress, Selenium, Jira of Azure DevOps",
      "ISTQB-certificering of vergelijkbaar",
      "Ervaring met tests in CI/CD-pipelines",
    ],
    offer: vastAanbod,
    stack: ["Playwright", "Cypress", "Selenium", "ISTQB", "CI/CD"],
  },
  {
    slug: "iam-engineer",
    title: "IAM Engineer",
    short: "Richt digitale identiteiten en toegangsrechten veilig en efficiënt in.",
    category: "Security",
    level: "Medior / Senior",
    location: "Hybride, heel Nederland",
    hours: "Full-time / Part-time",
    salary: "€ 4.000 – € 7.500 bruto p/m",
    intro:
      "Codeclan helpt organisaties bij de overheid, in de energiesector, het onderwijs en het bedrijfsleven om digitale identiteiten en toegangsrechten veilig en efficiënt in te richten. Daarvoor zoeken we een IAM Engineer met passie voor techniek, cybersecurity en automatisering.",
    tasksIntro: "Afhankelijk van je specialisatie werk je aan:",
    tasks: [
      "Identity management: gebruikersaccounts en levenscyclus",
      "Access management: toegangsrechten",
      "Identity governance: autorisatiemodellen en controles",
      "Authenticatie en autorisatie: SSO, MFA en RBAC",
      "IAM-automatisering",
    ],
    requirements: [
      "Minimaal 5 jaar ervaring als IAM Engineer of vergelijkbaar",
      "Hbo-niveau, of mbo met een onuitputtelijke drive",
      "Kennis van identiteitsbeheer, autorisaties en toegangsbeveiliging",
      "Kennis van SSO, MFA, OAuth2, SAML of SCIM",
      "Nieuwsgierig en gericht op blijven ontwikkelen",
    ],
    plus: [
      "Ervaring met Microsoft Entra ID, SailPoint, Okta of CyberArk (niet alles hoeft)",
      "Certificeringen als SC-300, SailPoint IdentityNow Engineer of CyberArk Defender",
      "Affiniteit met cloud en automatisering (PowerShell of Python)",
    ],
    offer: vastAanbod,
    stack: ["Entra ID", "SailPoint", "Okta", "CyberArk", "SAML"],
  },
  {
    slug: "cybersecurity-engineer",
    title: "Cybersecurity Engineer",
    short: "Houd de digitale omgeving van grote organisaties veilig en toekomstbestendig.",
    category: "Security",
    level: "Medior / Senior",
    location: "Hybride, heel Nederland",
    hours: "Full-time / Part-time",
    salary: "€ 4.000 – € 7.500 bruto p/m",
    intro:
      "Organisaties bij de overheid, in de energiesector, het onderwijs en het bedrijfsleven willen hun digitale omgeving veilig en toekomstbestendig houden. We zoeken een cybersecurityprofessional die nieuwsgierig is, analytisch denkt en technische uitdagingen aangaat.",
    tasksIntro: "Afhankelijk van je specialisatie werk je aan:",
    tasks: [
      "Security engineering",
      "Cloud security in Azure en AWS",
      "Application security",
      "Security operations: incidenten monitoren en analyseren",
      "Ethical hacking",
      "Information security en beleid",
      "DevSecOps en automatisering",
    ],
    requirements: [
      "Minimaal 5 jaar ervaring als Cybersecurity Engineer, Security Specialist, Security Analyst of vergelijkbaar",
      "Hbo-niveau, of mbo met een onuitputtelijke drive",
      "Kennis van netwerkbeveiliging, vulnerability management, incident response of application security",
      "Affiniteit met cloudomgevingen en/of softwareontwikkeling",
      "Je denkt in oplossingen en wilt je blijven ontwikkelen",
    ],
    plus: [
      "Tools als Microsoft Defender, Sentinel, Splunk of CrowdStrike",
      "Certificeringen als CISSP, CEH, OSCP of CompTIA Security+",
      "Kennis van ISO 27001, BIO of NIS2",
    ],
    offer: vastAanbod,
    stack: ["Azure", "AWS", "Sentinel", "ISO 27001", "NIS2"],
  },
  {
    slug: "stage-talent-acquisition",
    title: "Stage Talent Acquisition",
    short: "Leer het recruitmentvak bij Codeclan en LGITS.",
    category: "Stage",
    level: "Hbo/wo-student, jaar 3 of 4",
    location: "Groningen, hybride",
    hours: "32 uur per week",
    salary: "Stagevergoeding",
    intro:
      "Bij Codeclan en LGITS leer je het recruitmentvak van dichtbij. Je helpt het recruitmentteam om de beste collega's in tech te vinden en ondersteunt in het hele wervingsproces.",
    tasks: [
      "Vacatures opstellen en publiceren via jobboards en social media",
      "Kandidaten zoeken via LinkedIn, GitHub en communities",
      "Kennismakingsgesprekken voeren met sollicitanten",
      "Bijdragen aan employer branding",
      "Helpen bij meetups, beurzen en events",
      "Recruitmentprocessen en tools verbeteren",
    ],
    requirements: [
      "Hbo- of wo-student in jaar 3 of 4 van HRM, Psychologie, Bedrijfskunde of Communicatie",
      "Enthousiast, sociaal vaardig en hands-on",
      "Je durft initiatief te nemen en hebt een goed gevoel voor mensen",
      "Je communiceert helder in Nederlands en Engels",
      "Interesse in tech en digitaal talent is een grote pré",
    ],
    offer: [
      "Een veelzijdige stage van 32 uur per week met veel verantwoordelijkheid",
      "Stagevergoeding en professionele begeleiding",
      "Ruimte om mee te denken",
      "Deelname aan events, workshops en trainingen",
    ],
    stack: ["Recruitment", "Employer branding", "LinkedIn"],
  },
  {
    slug: "stage-brand-manager",
    title: "Stage Brand Manager",
    short: "Maak Codeclan en LGITS zichtbaar met creatieve content en campagnes.",
    category: "Stage",
    level: "Student, jaar 3 of 4",
    location: "Groningen, hybride",
    hours: "32 – 40 uur per week",
    salary: "Stagevergoeding",
    intro:
      "We zoeken een energieke en ambitieuze Brand Manager-stagiair die werkt aan de online zichtbaarheid van Codeclan en LGITS. Leren, experimenteren en impact maken staan centraal.",
    tasks: [
      "Social media beheren en optimaliseren: LinkedIn, Instagram, TikTok",
      "Contentkalenders opzetten en visuele en tekstuele content maken",
      "Meedenken over branding en merkidentiteit, samen met het management",
      "Campagnes en creatieve concepten opzetten",
      "Statistieken analyseren en verbeteringen voorstellen",
      "Helpen bij online en offline brandingevents",
    ],
    requirements: [
      "Derde- of vierdejaars student Marketing, Communicatie, Creative Business of vergelijkbaar",
      "Affiniteit met branding, storytelling en social media",
      "Vlot en foutloos schrijven in Nederlands en Engels",
      "Creatief, zelfstandig en vol ideeën",
      "Pré: ervaring met Canva, Adobe, Figma of planningstools",
    ],
    offer: [
      "Een stage van 32 tot 40 uur per week in een inspirerende omgeving",
      "Stagevergoeding",
      "Professionele begeleiding en ruimte voor eigen initiatief",
      "Teamuitjes en borrels",
    ],
    stack: ["Social media", "Content", "Branding"],
  },
];

export const categories: ("Alle" | Category)[] = ["Alle", "Development", "Test", "Security", "Stage"];

export const getVacature = (slug: string) => vacatures.find((v) => v.slug === slug);
