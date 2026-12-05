// Mini-challenges op de vacaturepagina's. Bewust simpel: het gaat om een leuke eerste kennismaking,
// niet om een echte selectie. Per vakgebied 10 vragen; de kandidaat krijgt er willekeurig één.

export type Challenge = {
  title: string; // korte kop, bv. "Spot de bug"
  question: string;
  code?: string;
  options: string[];
  answer: number; // index in options
  explain: string; // uitleg na het juiste antwoord (of als tip na twee pogingen)
};

export type Track = "dev" | "test" | "iam" | "security";

const dev: Challenge[] = [
  {
    title: "Wat print dit?",
    question: "Wat verschijnt er in de console?",
    code: `for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i));\n}`,
    options: ["0 1 2", "3 3 3", "0 0 0", "Een foutmelding"],
    answer: 1,
    explain: "Met var deelt elke callback dezelfde i. Als de timeouts afgaan is de loop klaar en is i al 3. Met let krijg je wel 0 1 2.",
  },
  {
    title: "Spot de bug",
    question: "Deze Java-check gaat soms mis. Waarom?",
    code: `String input = scanner.nextLine();\nif (input == "ja") {\n  doorgaan();\n}`,
    options: [
      "nextLine() geeft null terug",
      "Strings vergelijk je met equals(), niet met ==",
      "\"ja\" moet in enkele quotes",
      "Er mist een else",
    ],
    answer: 1,
    explain: "== vergelijkt of het hetzelfde object is, niet de inhoud. Gebruik \"ja\".equals(input).",
  },
  {
    title: "Spot de bug",
    question: "Deze methode crasht. Wat is het probleem?",
    code: `int total = 0;\nfor (int i = 0; i <= items.length; i++) {\n  total += items[i];\n}`,
    options: [
      "total moet een long zijn",
      "i moet bij 1 beginnen",
      "<= moet < zijn: de laatste index bestaat niet",
      "items.length moet items.size() zijn",
    ],
    answer: 2,
    explain: "Een klassieke off-by-one. Indexen lopen van 0 tot length - 1, dus i <= length leest één element te ver.",
  },
  {
    title: "Wat is het resultaat?",
    question: "Wat geeft deze JavaScript-regel terug?",
    code: `[1, 10, 2].sort()`,
    options: ["[1, 2, 10]", "[10, 2, 1]", "[1, 10, 2]", "[2, 1, 10]"],
    answer: 2,
    explain: "sort() sorteert standaard als tekst: \"1\", \"10\", \"2\". Voor getallen gebruik je sort((a, b) => a - b).",
  },
  {
    title: "Waar of niet waar?",
    question: "Wat geeft deze vergelijking in JavaScript?",
    code: `0.1 + 0.2 === 0.3`,
    options: ["true", "false", "undefined", "Een foutmelding"],
    answer: 1,
    explain: "Kommagetallen worden binair opgeslagen, dus 0.1 + 0.2 is 0.30000000000000004. Vergelijk met een kleine marge.",
  },
  {
    title: "Spot de bug",
    question: "data.items is altijd undefined. Wat mist er?",
    code: `async function load() {\n  const data = fetchData();\n  return data.items;\n}`,
    options: ["Een try/catch", "await vóór fetchData()", "JSON.parse(data)", "Een return in fetchData"],
    answer: 1,
    explain: "Zonder await is data een Promise, geen object. Met const data = await fetchData() werkt het.",
  },
  {
    title: "Spot de bug",
    question: "Deze regel geeft soms een NullPointerException. Hoe los je dat op?",
    code: `if (user.getName() != null && user != null) {\n  greet(user);\n}`,
    options: [
      "De twee checks omdraaien: eerst user != null",
      "&& vervangen door ||",
      "getName() vervangen door name",
      "Een extra != null toevoegen",
    ],
    answer: 0,
    explain: "&& stopt bij de eerste false. Check dus eerst of user bestaat, pas daarna roep je getName() aan.",
  },
  {
    title: "Spot het lek",
    question: "Wat is het grootste probleem met deze query?",
    code: `String sql = "SELECT * FROM users WHERE name = '" + name + "'";\nstatement.execute(sql);`,
    options: [
      "SELECT * is traag",
      "SQL-injectie: gebruik een parameterized query",
      "De tabelnaam moet in hoofdletters",
      "Er mist een puntkomma in de SQL",
    ],
    answer: 1,
    explain: "Met name = ' OR '1'='1 zie je ineens alle users. Een PreparedStatement met ? voorkomt dat.",
  },
  {
    title: "Maak het sneller",
    question: "Deze functie zoekt dubbele waarden. Hoe maak je hem het meest efficiënt?",
    code: `function hasDuplicate(list) {\n  for (let i = 0; i < list.length; i++)\n    for (let j = i + 1; j < list.length; j++)\n      if (list[i] === list[j]) return true;\n  return false;\n}`,
    options: [
      "De lijst eerst omdraaien",
      "Een Set bijhouden van wat je al gezien hebt",
      "De binnenste loop bij 0 laten beginnen",
      "Er een recursieve functie van maken",
    ],
    answer: 1,
    explain: "Twee geneste loops zijn O(n²). Met een Set check je in één keer door de lijst: O(n).",
  },
  {
    title: "Spot de bug",
    question: "faculteit(5) laat de applicatie crashen. Wat mist er?",
    code: `function faculteit(n) {\n  return n * faculteit(n - 1);\n}`,
    options: [
      "Een stopconditie, bv. if (n <= 1) return 1",
      "Een return-type",
      "n moet een string zijn",
      "faculteit moet async zijn",
    ],
    answer: 0,
    explain: "Zonder basisgeval roept de functie zichzelf eindeloos aan, tot een stack overflow.",
  },
];

const test: Challenge[] = [
  {
    title: "Grenswaarden",
    question: "Een veld accepteert leeftijden van 18 tot en met 65. Welke testwaarden zijn het best voor een grenswaardenanalyse?",
    options: ["20, 40, 60", "17, 18, 65, 66", "0, 100", "18 en 65"],
    answer: 1,
    explain: "Bugs zitten vaak op de randen. Test dus net onder, op en net boven elke grens.",
  },
  {
    title: "Spot de bug",
    question: "Deze test is altijd groen, ook als add() kapot is. Waarom?",
    code: `test("telt twee getallen op", () => {\n  add(2, 2);\n});`,
    options: ["De testnaam is te lang", "Er staat geen assertion in", "add moet async zijn", "2 + 2 is te simpel"],
    answer: 1,
    explain: "Zonder expect(add(2, 2)).toBe(4) controleert de test niets en faalt hij nooit.",
  },
  {
    title: "Flaky test",
    question: "Deze UI-test faalt af en toe op de buildserver. Wat is de beste oplossing?",
    code: `page.click("#opslaan");\nThread.sleep(2000);\nassertTrue(page.isVisible("#melding"));`,
    options: [
      "De sleep verhogen naar 5000",
      "Een expliciete wait tot #melding zichtbaar is",
      "De test vaker draaien",
      "De assertion weghalen",
    ],
    answer: 1,
    explain: "Een vaste sleep is soms te kort en meestal te lang. Wacht expliciet op de conditie die je verwacht.",
  },
  {
    title: "Robuuste selector",
    question: "Welke selector breekt het minst snel als het design verandert?",
    options: [
      "/html/body/div[3]/form/button[2]",
      ".btn.btn-primary.mt-4",
      "[data-testid=\"opslaan\"]",
      "button:nth-child(5)",
    ],
    answer: 2,
    explain: "Een data-testid is speciaal voor tests bedoeld en verandert niet mee met opmaak of structuur.",
  },
  {
    title: "Spot de bug",
    question: "De test faalt: isAdult(18) geeft false. Waar zit de fout?",
    code: `function isAdult(age) {\n  return age > 18;\n}\n\nexpect(isAdult(18)).toBe(true);`,
    options: ["In de test: 18 is geen volwassene", "In de functie: > moet >= zijn", "expect moet assert zijn", "age moet een string zijn"],
    answer: 1,
    explain: "Met 18 ben je volwassen, dus de grens hoort erbij. Mooi voorbeeld van waarom grenswaarden testen loont.",
  },
  {
    title: "Testpiramide",
    question: "Volgens de testpiramide: van welk soort tests heb je er het meest?",
    options: ["End-to-end tests", "Handmatige tests", "Unit tests", "Integratietests"],
    answer: 2,
    explain: "Unit tests zijn snel, goedkoop en stabiel. Hoe hoger in de piramide, hoe minder tests je nodig hebt.",
  },
  {
    title: "Begrippen",
    question: "Wat is het doel van een regressietest?",
    options: [
      "Controleren of nieuwe functionaliteit snel genoeg is",
      "Controleren of bestaande functionaliteit nog werkt na een wijziging",
      "Testen met echte gebruikers",
      "De testdekking verhogen tot 100%",
    ],
    answer: 1,
    explain: "Na elke wijziging wil je zeker weten dat je niets hebt stukgemaakt wat eerst wel werkte.",
  },
  {
    title: "Gherkin",
    question: "Welke regel hoort bij de Then-stap van dit scenario?",
    code: `Scenario: Inloggen met geldige gegevens\n  Given de gebruiker staat op de inlogpagina\n  When hij inlogt met een geldig wachtwoord\n  Then ...`,
    options: [
      "de gebruiker opent de browser",
      "de gebruiker vult zijn e-mailadres in",
      "de gebruiker ziet de melding 'Welkom terug'",
      "de database bevat een gebruiker",
    ],
    answer: 2,
    explain: "Given is de beginsituatie, When de actie en Then het verwachte, zichtbare resultaat.",
  },
  {
    title: "API-test",
    question: "Je test een REST-API. Een POST maakt succesvol een nieuwe klant aan. Welke statuscode verwacht je volgens de conventie?",
    options: ["200 OK", "201 Created", "204 No Content", "302 Found"],
    answer: 1,
    explain: "201 Created geeft aan dat er een nieuwe resource is aangemaakt, vaak met een Location-header erbij.",
  },
  {
    title: "Equivalentieklassen",
    question: "Een veld accepteert een aantal van 1 tot en met 10. Hoeveel equivalentieklassen zijn er minimaal?",
    options: ["1", "2", "3", "10"],
    answer: 2,
    explain: "Te laag (< 1), geldig (1–10) en te hoog (> 10). Uit elke klasse test je minstens één waarde.",
  },
];

const iam: Challenge[] = [
  {
    title: "Begrippen",
    question: "Welke stap bepaalt wát een ingelogde gebruiker mag doen?",
    options: ["Authenticatie", "Autorisatie", "Identificatie", "Federatie"],
    answer: 1,
    explain: "Authenticatie bewijst wie je bent, autorisatie bepaalt wat je vervolgens mag.",
  },
  {
    title: "Least privilege",
    question: "Een nieuwe stagiair moet maandrapportages kunnen bekijken. Welke toegang geef je?",
    options: [
      "Dezelfde rechten als zijn begeleider",
      "Admin, dan hoeft hij nergens om te vragen",
      "Alleen-lezen op de rapportages",
      "Lees- en schrijfrechten op de hele share",
    ],
    answer: 2,
    explain: "Least privilege: precies de rechten die nodig zijn voor de taak, niet meer.",
  },
  {
    title: "MFA",
    question: "Welke combinatie is echte multifactorauthenticatie?",
    options: [
      "Wachtwoord + beveiligingsvraag",
      "Wachtwoord + pincode",
      "Wachtwoord + code uit een authenticator-app",
      "Twee verschillende wachtwoorden",
    ],
    answer: 2,
    explain: "MFA combineert verschillende soorten factoren: iets wat je weet en iets wat je hebt (of bent). De andere opties zijn allemaal 'iets wat je weet'.",
  },
  {
    title: "Joiner-Mover-Leaver",
    question: "Een medewerker gaat vrijdag uit dienst. Wat is het belangrijkste dat op zijn laatste werkdag gebeurt?",
    options: [
      "Zijn wachtwoord resetten",
      "Al zijn accounts en toegang intrekken",
      "Zijn mailbox verwijderen",
      "Hem uit de verjaardagskalender halen",
    ],
    answer: 1,
    explain: "Bij een leaver trek je alle toegang tijdig in. Achtergebleven accounts zijn een bekend beveiligingsrisico.",
  },
  {
    title: "RBAC",
    question: "Wat is een rol in role-based access control?",
    options: [
      "Een individueel gebruikersaccount",
      "Een bundel rechten die je aan gebruikers toekent",
      "Een wachtwoordbeleid",
      "Een afdeling in het HR-systeem",
    ],
    answer: 1,
    explain: "Je geeft rechten aan rollen en rollen aan mensen. Dat is beter te beheren dan rechten per persoon.",
  },
  {
    title: "Single sign-on",
    question: "Welk protocol wordt veel gebruikt voor single sign-on in webapplicaties?",
    options: ["SMTP", "SAML 2.0", "FTP", "SNMP"],
    answer: 1,
    explain: "SAML 2.0 (en OpenID Connect) wisselt identiteitsgegevens uit tussen een identity provider en applicaties.",
  },
  {
    title: "OAuth",
    question: "Waar dient een refresh token voor?",
    options: [
      "Het wachtwoord van de gebruiker opslaan",
      "Een nieuw access token ophalen zonder opnieuw in te loggen",
      "De sessie direct beëindigen",
      "De gebruiker uitnodigen voor MFA",
    ],
    answer: 1,
    explain: "Access tokens leven kort. Met een refresh token haal je een nieuwe op, zonder dat de gebruiker opnieuw inlogt.",
  },
  {
    title: "Spot het lek",
    question: "Deze API vertrouwt het token van de gebruiker. Wat gaat er mis?",
    code: `const payload = jwt.decode(token);\nif (payload.role === "admin") {\n  toonAdminPanel();\n}`,
    options: [
      "decode controleert de handtekening niet: gebruik verify",
      "role moet in hoofdletters",
      "Er mist een try/catch",
      "Tokens mogen geen rol bevatten",
    ],
    answer: 0,
    explain: "decode leest alleen de inhoud. Iedereen kan zelf een token met role admin maken. Met jwt.verify en de juiste sleutel check je dat het token echt is.",
  },
  {
    title: "Functiescheiding",
    question: "Dezelfde medewerker kan betalingen aanmaken én goedkeuren. Welk principe wordt hier geschonden?",
    options: ["Single sign-on", "Segregation of duties", "Defense in depth", "Zero downtime"],
    answer: 1,
    explain: "Bij segregation of duties verdeel je kritieke stappen over meerdere personen, zodat één persoon niet alles alleen kan.",
  },
  {
    title: "Hercertificering",
    question: "Managers beoordelen elk kwartaal de toegangsrechten van hun team. Wat is het doel?",
    options: [
      "Nieuwe wachtwoorden uitdelen",
      "Overbodige of opgestapelde rechten opsporen en intrekken",
      "Licentiekosten berekenen",
      "De helpdesk ontlasten",
    ],
    answer: 1,
    explain: "Mensen wisselen van rol en houden oude rechten. Met een access review ruim je die op.",
  },
];

const security: Challenge[] = [
  {
    title: "Spot het lek",
    question: "Wat is het risico van deze regel?",
    code: `const naam = new URLSearchParams(location.search).get("naam");\ndocument.getElementById("welkom").innerHTML = "Hoi " + naam;`,
    options: [
      "Cross-site scripting (XSS)",
      "SQL-injectie",
      "Een geheugenlek",
      "Geen risico, het is maar tekst",
    ],
    answer: 0,
    explain: "Met ?naam=<img src=x onerror=...> voert de browser code uit. Gebruik textContent in plaats van innerHTML.",
  },
  {
    title: "Wachtwoorden opslaan",
    question: "Hoe sla je wachtwoorden van gebruikers het veiligst op?",
    options: ["Als MD5-hash", "Base64-gecodeerd", "Met bcrypt of Argon2", "Versleuteld met AES en de sleutel in de code"],
    answer: 2,
    explain: "bcrypt en Argon2 zijn bewust traag en gebruiken een salt. MD5 is te snel en Base64 is gewoon omkeerbaar.",
  },
  {
    title: "Phishing",
    question: "Je krijgt een mail van support@mijnb4nk-veilig.nl: 'Uw rekening wordt vandaag geblokkeerd, klik hier.' Wat doe je?",
    options: [
      "Snel klikken, voordat de rekening dicht gaat",
      "Antwoorden en om meer uitleg vragen",
      "Niet klikken en de mail melden als phishing",
      "Doorsturen naar collega's als waarschuwing, met link",
    ],
    answer: 2,
    explain: "Druk, een nep-domein (een 4 in plaats van een a) en een link: klassieke phishing. Melden en verwijderen.",
  },
  {
    title: "Spot het lek",
    question: "Deze endpoint geeft geüploade bestanden terug. Wat kan een aanvaller doen?",
    code: `app.get("/download", (req, res) => {\n  res.sendFile("/var/app/uploads/" + req.query.file);\n});`,
    options: [
      "Path traversal, bv. ?file=../../etc/passwd",
      "Een DDoS-aanval",
      "Cross-site scripting",
      "Niets, sendFile is veilig",
    ],
    answer: 0,
    explain: "Met ../ kom je buiten de uploadmap. Normaliseer het pad en controleer dat het binnen de map blijft, of werk met een lijst van toegestane bestanden.",
  },
  {
    title: "Secrets",
    question: "Een collega heeft dit gepusht naar een publieke repository. Wat doe je eerst?",
    code: `const STRIPE_KEY = "sk_live_51Hx...";`,
    options: [
      "De regel verwijderen en opnieuw committen",
      "De sleutel direct intrekken en een nieuwe aanmaken",
      "De repository privé maken",
      "Niets, niemand kijkt naar die repo",
    ],
    answer: 1,
    explain: "Een gelekte sleutel moet je als gecompromitteerd beschouwen: hij staat nog in de git-historie. Eerst roteren, daarna opruimen en voortaan een secret manager gebruiken.",
  },
  {
    title: "Begrippen",
    question: "Wat is het verschil tussen hashen en versleutelen?",
    options: [
      "Er is geen verschil",
      "Versleutelen is omkeerbaar met een sleutel, hashen is eenrichtingsverkeer",
      "Hashen is omkeerbaar, versleutelen niet",
      "Hashen werkt alleen op wachtwoorden",
    ],
    answer: 1,
    explain: "Versleutelde data kun je met de juiste sleutel terughalen. Een hash kun je alleen opnieuw berekenen en vergelijken.",
  },
  {
    title: "CSRF",
    question: "Wat helpt het best tegen cross-site request forgery?",
    options: [
      "Een langer wachtwoord",
      "Een CSRF-token en SameSite-cookies",
      "HTTP in plaats van HTTPS",
      "Een captcha op de homepage",
    ],
    answer: 1,
    explain: "CSRF misbruikt cookies die de browser automatisch meestuurt. Een uniek token per formulier en SameSite-cookies blokkeren dat.",
  },
  {
    title: "Netwerk",
    question: "Een poortscan toont dat poort 22 open staat. Welke dienst draait daar meestal?",
    options: ["HTTP", "SSH", "DNS", "SMTP"],
    answer: 1,
    explain: "Poort 22 is SSH. Zet daar bij voorkeur key-based login aan en wachtwoordlogin uit.",
  },
  {
    title: "TLS",
    question: "Wat beschermt HTTPS (TLS) vooral?",
    options: [
      "De server tegen DDoS-aanvallen",
      "De vertrouwelijkheid en integriteit van data onderweg",
      "De database tegen SQL-injectie",
      "De gebruiker tegen phishing",
    ],
    answer: 1,
    explain: "TLS versleutelt en beschermt het verkeer tussen client en server. Voor de rest heb je andere maatregelen nodig.",
  },
  {
    title: "Defense in depth",
    question: "Wat betekent 'defense in depth'?",
    options: [
      "Eén zo sterk mogelijke firewall",
      "Meerdere beveiligingslagen, zodat één fout niet meteen alles opent",
      "Alleen de diepste systemen beveiligen",
      "Pentesten tot op de broncode",
    ],
    answer: 1,
    explain: "Firewall, MFA, patching, logging, back-ups: valt één laag weg, dan houden de andere de aanvaller nog tegen.",
  },
];

export const tracks: Record<Track, { label: string; intro: string; items: Challenge[] }> = {
  dev: { label: "Developer-challenge", intro: "Een klein stukje code, één vraag.", items: dev },
  test: { label: "Tester-challenge", intro: "Denk als een tester: waar gaat het mis?", items: test },
  iam: { label: "IAM-challenge", intro: "Wie mag wat, en waarom?", items: iam },
  security: { label: "Security-challenge", intro: "Kijk door de ogen van een aanvaller.", items: security },
};

/** Welke challenge bij welke vacature hoort. Stages hebben er bewust geen. */
export const trackForVacature: Record<string, Track> = {
  "software-engineer": "dev",
  "test-automation-engineer": "test",
  "iam-engineer": "iam",
  "cybersecurity-engineer": "security",
};
