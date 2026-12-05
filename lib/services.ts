// Inhoud van de dienstpagina's (/diensten/[slug]).
// Bewust zonder verzonnen cijfers of garanties: die vult Codeclan zelf aan.

export type Service = {
  slug: string;
  name: string;
  short: string;
  subject: string; // voorgekozen onderwerp in het contactformulier
  icon: "code" | "users" | "user" | "compass";
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  pains: string[];
  offer: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  fit: string[];
  roles: string[];
  faq: { q: string; a: string }[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "software-ontwikkeling",
    name: "Software bouwen & beheren",
    short: "Wij ontwerpen, bouwen en beheren maatwerksoftware.",
    subject: "Software laten bouwen",
    icon: "code",
    eyebrow: "Software bouwen & beheren",
    title: "Van idee tot productie.",
    highlight: "En daarna blijven we.",
    intro:
      "Wij nemen de verantwoordelijkheid voor jouw applicatie: ontwerp, bouw, testen, livegang en beheer. Eén vast team, één aanspreekpunt en een kwaliteitsstandaard waar we zelf voor tekenen.",
    pains: [
      "Je hebt een duidelijk idee, maar niet het team om het te bouwen.",
      "Je bestaande applicatie is verouderd en niemand durft er nog aan te komen.",
      "Na de oplevering van het vorige project bleef er niemand over voor beheer.",
      "Je wilt resultaat kopen, niet uren.",
    ],
    offer: [
      { title: "Maatwerkapplicaties", text: "Web, backend en integraties, gebouwd op een moderne en onderhoudbare stack." },
      { title: "Kwaliteit ingebouwd", text: "Testautomatisering, code reviews en CI/CD vanaf de eerste sprint." },
      { title: "Beheer & doorontwikkeling", text: "Monitoring, updates en nieuwe features. Jouw applicatie blijft in goede handen." },
      { title: "Modernisering", text: "Legacy stap voor stap vernieuwen, zonder je organisatie stil te leggen." },
    ],
    steps: [
      { title: "Verkennen", text: "We brengen samen je doelen, gebruikers en randvoorwaarden in kaart." },
      { title: "Ontwerpen", text: "Architectuur, planning en een helder voorstel. Je weet waar je aan toe bent." },
      { title: "Bouwen", text: "In korte sprints, met elke sprint werkende software die je kunt zien en testen." },
      { title: "Beheren", text: "Na livegang blijven wij eigenaar van de techniek en ontwikkelen we door." },
    ],
    fit: [
      "Je wilt één partij die verantwoordelijk is voor het eindresultaat",
      "Je hebt geen eigen ontwikkelteam (of wilt dat niet uitbreiden)",
      "Je zoekt een partner voor de lange termijn, ook na oplevering",
    ],
    roles: ["Java", ".NET", "Front-end", "Python", "Testautomatisering", "DevOps", "Cloud", "Security"],
    faq: [
      {
        q: "Wie is eigenaar van de code?",
        a: "Daar maken we vooraf heldere afspraken over. De gebruikelijke route is dat jij eigenaar wordt van de broncode.",
      },
      {
        q: "Kunnen jullie ook een bestaande applicatie overnemen?",
        a: "Ja. We starten met een technische scan, zodat we weten wat er ligt, en nemen daarna bouw en beheer over.",
      },
      {
        q: "Werken jullie op basis van een vaste prijs?",
        a: "Dat kan, afhankelijk van hoe goed de scope vooraf te bepalen is. Anders werken we met een vast team per sprint.",
      },
    ],
    cta: "Bespreek je project",
  },
  {
    slug: "team-as-a-service",
    name: "Team as a Service",
    short: "Een compleet, ingespeeld team dat meteen levert.",
    subject: "Team as a Service",
    icon: "users",
    eyebrow: "Team as a Service",
    title: "Een compleet team.",
    highlight: "Zonder wervingstraject.",
    intro:
      "Developers, testers en een lead die al op elkaar zijn ingespeeld. Het team werkt met jouw roadmap, onze werkwijze en een vaste kwaliteitsstandaard, en schaalt mee met wat je nodig hebt.",
    pains: [
      "Je roadmap loopt vast omdat je niet snel genoeg mensen kunt aannemen.",
      "Losse freelancers inhuren levert geen team op.",
      "Je wilt flexibel kunnen op- en afschalen zonder lange contracten.",
      "Je mist senioriteit om een team zelf aan te sturen.",
    ],
    offer: [
      { title: "Samengesteld op maat", text: "De juiste mix van developers, testers en een lead voor jouw vraag." },
      { title: "Eigen werkwijze", text: "Scrum, CI/CD en testautomatisering zitten er standaard in." },
      { title: "Flexibel schalen", text: "Uitbreiden of afschalen per sprint, in overleg." },
      { title: "Kennis blijft", text: "Documentatie en kennisoverdracht horen erbij, zodat niets verloren gaat." },
    ],
    steps: [
      { title: "Vraag scherp", text: "We bespreken je doelen, stack en gewenste startdatum." },
      { title: "Team samenstellen", text: "We stellen een team voor uit onze eigen developers en testers." },
      { title: "Onboarden", text: "Het team leert je domein en systemen kennen en levert snel de eerste resultaten." },
      { title: "Leveren & bijsturen", text: "Vaste demo's en evaluaties, en we schalen bij waar nodig." },
    ],
    fit: [
      "Je hebt meer werk dan je eigen team aankan",
      "Je wilt een team, geen losse individuen",
      "Je wilt snel kunnen starten en flexibel blijven",
    ],
    roles: ["Developers", "Testers", "Tech lead", "Scrum master", "DevOps", "Security"],
    faq: [
      {
        q: "Hoe snel kan een team starten?",
        a: "Dat hangt af van de samenstelling en je stack. In het eerste gesprek geven we een realistische startdatum.",
      },
      {
        q: "Wie stuurt het team aan?",
        a: "Het team heeft een eigen lead. Jij bepaalt de prioriteiten, wij zorgen voor de uitvoering.",
      },
      {
        q: "Kunnen we later doorgroeien naar volledig beheer?",
        a: "Ja. Veel opdrachtgevers starten met een team en laten ons daarna ook het beheer doen.",
      },
    ],
    cta: "Stel je team samen",
  },
  {
    slug: "detachering",
    name: "Detachering",
    short: "Ervaren specialisten die direct meedraaien.",
    subject: "Detachering",
    icon: "user",
    eyebrow: "Detachering",
    title: "De juiste specialist.",
    highlight: "Direct inzetbaar.",
    intro:
      "Medior en senior developers, testers en security-specialisten die vast in dienst zijn bij Codeclan en meteen meedraaien in jouw team. Met elke twee weken een Clanday om scherp te blijven.",
    pains: [
      "Je zoekt al maanden naar een ervaren developer of tester.",
      "Een project vraagt tijdelijk specifieke kennis die je niet in huis hebt.",
      "Je wilt zekerheid over kwaliteit, niet een cv-gok.",
      "Je wilt korte lijnen met één vast aanspreekpunt.",
    ],
    offer: [
      { title: "Ervaren vakmensen", text: "Medior en senior professionals met ruime ervaring bij grote organisaties." },
      { title: "Vast in dienst", text: "Onze specialisten zijn in dienst bij Codeclan: betrokken en voor de lange termijn." },
      { title: "Blijven groeien", text: "Elke twee weken een Clanday voor certificeringen en kennisdeling." },
      { title: "Persoonlijke begeleiding", text: "Een vast aanspreekpunt dat de samenwerking actief volgt." },
    ],
    steps: [
      { title: "Kennismaken", text: "We bespreken de rol, het team en de cultuur." },
      { title: "Voorstel", text: "Je ontvangt een of meer passende profielen." },
      { title: "Kennismakingsgesprek", text: "Je spreekt de kandidaat zelf, zonder ingewikkelde procedure." },
      { title: "Start & begeleiding", text: "We blijven betrokken en evalueren regelmatig." },
    ],
    fit: [
      "Je zoekt één of enkele specialisten voor je eigen team",
      "Je wilt zelf de regie over het werk houden",
      "Je wilt kwaliteit en betrokkenheid op de lange termijn",
    ],
    roles: ["Java developer", ".NET developer", "Front-end developer", "Python developer", "Test automation engineer", "IAM engineer", "Cybersecurity engineer"],
    faq: [
      {
        q: "Zijn jullie specialisten freelancers?",
        a: "Nee, onze specialisten zijn vast in dienst bij Codeclan. Dat zorgt voor betrokkenheid en continuïteit.",
      },
      {
        q: "Werken jullie landelijk?",
        a: "Ja, onze specialisten werken bij opdrachtgevers door heel Nederland, vaak hybride.",
      },
      {
        q: "Kunnen jullie ook via een raamovereenkomst of broker werken?",
        a: "Ja, we werken zowel rechtstreeks als via tussenpartijen.",
      },
    ],
    cta: "Vraag een specialist aan",
  },
  {
    slug: "consultancy",
    name: "Consultancy",
    short: "Advies over architectuur, kwaliteit en security.",
    subject: "Consultancy",
    icon: "compass",
    eyebrow: "Consultancy",
    title: "Richting geven.",
    highlight: "En helpen uitvoeren.",
    intro:
      "Onze consultants kijken met je mee naar architectuur, softwarekwaliteit, IAM en security. Geen dik rapport dat in een la verdwijnt, maar advies dat we samen met jou uitvoeren.",
    pains: [
      "Je twijfelt of je architectuur klaar is voor de komende jaren.",
      "Je wilt weten hoe goed je code en testaanpak eigenlijk zijn.",
      "Toegangsbeheer en security vragen om meer aandacht dan je kunt geven.",
      "Je hebt een second opinion nodig voor een grote technische keuze.",
    ],
    offer: [
      { title: "Architectuur", text: "Advies over opzet, schaalbaarheid en de keuzes voor de komende jaren." },
      { title: "Code- & kwaliteitsreview", text: "Een eerlijke blik op je code, tests en ontwikkelproces, met concrete verbeterpunten." },
      { title: "IAM & cybersecurity", text: "Identity & access management en security, van analyse tot implementatie." },
      { title: "Testaanpak", text: "Teststrategie en testautomatisering die passen bij jouw team en tempo." },
    ],
    steps: [
      { title: "Intake", text: "We bepalen samen de vraag en wat een goed resultaat is." },
      { title: "Analyse", text: "We duiken in je systemen, code en processen." },
      { title: "Advies", text: "Concrete, haalbare aanbevelingen met prioriteit." },
      { title: "Uitvoering", text: "Desgewenst voeren we het advies samen met je team uit." },
    ],
    fit: [
      "Je staat voor een belangrijke technische keuze",
      "Je wilt de kwaliteit of veiligheid van je software verbeteren",
      "Je wilt advies van mensen die zelf bouwen",
    ],
    roles: ["Architectuur", "Code review", "IAM", "Cybersecurity", "Teststrategie", "DevOps"],
    faq: [
      {
        q: "Hoe lang duurt een traject?",
        a: "Van een korte review van enkele dagen tot langere begeleiding. Dat stemmen we af op je vraag.",
      },
      {
        q: "Werken jullie samen met LGITS?",
        a: "Ja. Voor DevOps, analyse en architectuur werken we samen met ons zusterbedrijf LGITS.",
      },
    ],
    cta: "Vraag advies aan",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
