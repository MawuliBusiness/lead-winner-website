import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";

const root = new URL("../", import.meta.url);
const input = new URL("../site/", import.meta.url);
const output = new URL("../dist/", import.meta.url);
mkdirSync(output, { recursive: true });
for (const page of ["index.html", "privacy.html"]) {
  const source = new URL(page + ".gz", input);
  let html = gunzipSync(readFileSync(source)).toString("utf8");
  if (page === "index.html") {
    // De goede Lead Winner-productiesite blijft de bron. Alleen de CTA en
    // de bijbehorende proefperiode-teksten worden bij de build aangepast.
    const replacements = [
      ["7 dagen gratis <span", "Probeer een gratis demo <span"],
      ["Start je gratis proefperiode ↗", "Probeer een gratis demo ↗"],
      ["Wij richten jouw WhatsApp-assistent in. Daarna probeer je hem 7 dagen gratis, inclusief opvolging van gemiste oproepen.", "Ontdek in een gratis demo hoe Lead Winner klantvragen beantwoordt en aanvragen opvolgt."],
      ["Wij richten jouw WhatsApp-assistent in. Daarna probeer je hem 7 dagen gratis.", "Bekijk hoe Lead Winner voor jouw bedrijf kan werken met een gratis demo."],
      ["Hoe werkt de gratis proefperiode?", "Hoe werkt de gratis demo?"],
      ["Je vraagt de proefperiode aan via WhatsApp. We stemmen de assistent af op jouw bedrijf en testen de inrichting. Zodra de assistent werkt, starten jouw 7 gratis dagen, inclusief opvolging van gemiste oproepen. Vooraf bespreken we de kosten en voorwaarden voor gebruik na de proefperiode.", "Vraag de gratis demo aan via WhatsApp. We laten zien hoe Lead Winner voor jouw bedrijf klantvragen beantwoordt en aanvragen opvolgt. Je zit nergens aan vast."],
      ["Aanvragen via WhatsApp · De 7 dagen starten zodra je assistent werkt", "Vraag vrijblijvend je gratis demo aan via WhatsApp"],
      ["Hoi%2C%20ik%20wil%20graag%20de%20Lead%20Winner%20WhatsApp-assistent%207%20dagen%20gratis%20proberen.", "Hoi%2C%20ik%20wil%20graag%20een%20gratis%20demo%20van%20Lead%20Winner%20aanvragen."],
    ];
    for (const [before, after] of replacements) {
      if (!html.includes(before)) throw new Error("Verwachte tekst niet gevonden: " + before);
      html = html.replaceAll(before, after);
    }
    // Brancheoverstijgende positionering; behoud de bestaande vormgeving en interacties.
    const positioning = [
  [
    "Lead Winner | AI WhatsApp-assistent voor installateurs",
    "Lead Winner | AI-klantenservice voor bedrijven op WhatsApp"
  ],
  [
    "Jij bent bezig. Je klanten krijgen antwoord. Lead Winner beantwoordt WhatsApp-vragen en volgt gemiste oproepen op. Inclusief overzicht en menselijke overdracht.",
    "Voor bedrijven die bereikbaar zijn via WhatsApp. Beantwoord klantvragen automatisch, volg aanvragen op en behoud zelf de controle."
  ],
  [
    "Jouw AI WhatsApp-assistent",
    "Jouw AI-klantenservice op WhatsApp"
  ],
  [
    "Jij bent bezig.<br><span>Je klanten krijgen antwoord.</span>",
    "Altijd bereikbaar.<br><span>Zonder altijd beschikbaar te zijn.</span>"
  ],
  [
    "Van de eerste vraag tot een gemiste oproep. Lead Winner helpt je klanten via WhatsApp, verzamelt informatie en laat weten wanneer jij nodig bent.",
    "Is jouw bedrijf bereikbaar via WhatsApp? Lead Winner beantwoordt klantvragen, volgt aanvragen op en schakelt jou alleen in wanneer dat nodig is."
  ],
  [
    "Gemiste oproepen opvolgen inbegrepen",
    "Automatische antwoorden via WhatsApp"
  ],
  [
    "Je bestaande website kan blijven",
    "Jij behoudt de controle"
  ],
  [
    "Klantvraag</button>",
    "Afspraak verplaatsen</button>"
  ],
  [
    "Ik wil een airco voor twee slaapkamers.",
    "Ik wil graag een afspraak maken."
  ],
  [
    "Ik help je graag! In welke plaats wil je de airco laten installeren?",
    "Natuurlijk! Voor welke dienst wil je een afspraak maken?"
  ],
  [
    "Kan de installatie ook op zaterdag?",
    "Is er een uitzondering mogelijk op jullie voorwaarden?"
  ],
  [
    "De klant wil een airco voor twee slaapkamers in Arnhem. De gewenste installatiedag vraagt om jouw bevestiging. Er is nog niets toegezegd.",
    "De klant vraagt om een uitzondering op de voorwaarden. Jouw bevestiging is nodig. Er is nog niets toegezegd."
  ],
  [
    "['customer','Hoi! Werken jullie ook in Arnhem?'],['ai','Hoi! Ja, Arnhem valt binnen ons werkgebied. Waar kan ik je mee helpen?'],['customer','Ik wil graag een offerte voor een airco.'],['ai','Natuurlijk. Voor hoeveel ruimtes wil je een airco laten plaatsen?']",
    "['customer','Kan mijn afspraak verplaatst worden?'],['ai','Natuurlijk, ik help je graag. Wanneer staat je huidige afspraak gepland en naar welke dag wil je deze verplaatsen?'],['customer','Mijn afspraak is dinsdag om 14:00. Kan het donderdag?'],['ai','Bedankt! Ik geef je verzoek door aan mijn collega. Je ontvangt een bevestiging zodra de wijziging is gecontroleerd.']"
  ],
  [
    "Een nieuwe aanvraag krijgt vorm.",
    "Verzoek om afspraak te verplaatsen."
  ],
  [
    "De klant zoekt een airco in Arnhem. De assistent vraagt door om de aanvraag voor te bereiden.",
    "De klant wil de afspraak van dinsdag 14:00 naar donderdag verplaatsen. De wijziging is nog niet bevestigd."
  ],
  [
    "owner:'AI-assistent',next:'De assistent verzamelt de benodigde informatie. Jij hoeft deze eerste vragen niet zelf te stellen.'",
    "owner:'Jij of je medewerker',next:'Reactie nodig: controleer de beschikbaarheid en bevestig de wijziging aan de klant.'"
  ],
  [
    "Ik wil meer weten over airco-onderhoud.",
    "Ik wil graag meer weten over jullie diensten."
  ],
  [
    "Ik help je graag. Welk merk airco heb je en wanneer is deze voor het laatst onderhouden?",
    "Natuurlijk! Over welke dienst wil je meer informatie?"
  ],
  [
    "De klant reageert op de WhatsApp-opvolging en vraagt naar onderhoud.",
    "De klant reageert op de WhatsApp-opvolging en vraagt naar de diensten."
  ],
  [
    "De klant vraagt om installatie op zaterdag. Jouw bevestiging is nodig. Er is nog geen afspraak gemaakt.",
    "De klant vraagt om een uitzondering op de voorwaarden. Jouw bevestiging is nodig."
  ],
  [
    "Reactie nodig: beoordeel de gewenste dag en geef zelf antwoord.",
    "Reactie nodig: beoordeel het verzoek en geef zelf antwoord."
  ],
  [
    "key==='hulp'",
    "(key==='hulp'||key==='vraag')"
  ],
  [
    "Voor de start bespreken we wat jouw bedrijf nodig heeft en welke voorwaarden na de proefperiode gelden.",
    "Voor de start bespreken we wat jouw bedrijf nodig heeft en welke voorwaarden gelden."
  ],
  [
    "AI WhatsApp-assistent. Inclusief opvolging van gemiste oproepen.",
    "AI-klantenservice voor bedrijven die bereikbaar zijn via WhatsApp."
  ],
  [
    "<section id=\"werking\">",
    "<section aria-label=\"Voor wie\"><div class=\"wrap\"><div class=\"section-head\"><div class=\"eyebrow\">Voor wie?</div><h2>Bereikbaar via WhatsApp?</h2><p>Lead Winner is er voor bedrijven die regelmatig klantvragen en aanvragen via WhatsApp ontvangen. Van salons en rijscholen tot installatiebedrijven en andere lokale dienstverleners.</p></div></div></section><section id=\"werking\">"
  ]
];
    for (const [before, after] of positioning) {
      if (!html.includes(before)) throw new Error("Positionering: verwachte tekst niet gevonden: " + before);
      html = html.replaceAll(before, after);
    }
    if (/7 dagen gratis|7 gratis dagen|gratis proefperiode/i.test(html)) {
      throw new Error("Verouderde proefperiode-tekst staat nog op de homepage");
    }
  }
  writeFileSync(new URL(page, output), html);
}
for (const asset of ["leadwinner-mark.webp", "og-preview.png"]) {
  copyFileSync(new URL(asset, input), new URL(asset, output));
}
const page = readFileSync(new URL("index.html", output), "utf8");
if (!page.includes('property="og:image"') || !page.includes("Lead Winner") ||
    page.includes("VAN DE") || page.includes("KLIMAATTECH")) {
  throw new Error("Lead Winner website validation failed");
}
console.log("Lead Winner static website built from production backup");
