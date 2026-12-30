import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { agencyPages } from "./agency-site.mjs";

const root = new URL("../", import.meta.url);
const input = new URL("../site/", import.meta.url);
const output = new URL("../dist/", import.meta.url);
mkdirSync(output, { recursive: true });
for (const page of ["index.html", "privacy.html"]) {
  const source = new URL(page + ".gz", input);
  let html = gunzipSync(readFileSync(source)).toString("utf8");
  if (page === "privacy.html") {
    if (!html.includes("<main>") || !html.includes("</main>")) throw new Error("Privacy template missing main element");
    const policy = `<main>
<section class="doc">
<div class="smal">
<div class="doc-kop"><div class="eyebrow">Privacy</div><h1>Privacyverklaring Lead&nbsp;Winner</h1><p class="intro">In deze verklaring leest u hoe Lead Winner persoonsgegevens verwerkt bij het gebruik van onze website, zakelijke software en mobiele app.</p><p class="bijgewerkt">Laatst bijgewerkt: 19 december 2026</p></div>
<nav class="toc" aria-label="Inhoud van deze pagina"><div class="toc-kop">Op deze pagina</div><ol><li><a href="#wie-zijn-wij">Wie zijn wij?</a></li>
<li><a href="#voor-wie">Voor wie geldt deze verklaring?</a></li>
<li><a href="#rollen">Wie is verantwoordelijk voor uw gegevens?</a></li>
<li><a href="#gegevens">Welke gegevens verwerken wij?</a></li>
<li><a href="#doeleinden">Waarom gebruiken wij deze gegevens?</a></li>
<li><a href="#rechtsgronden">Op welke grondslag verwerken wij?</a></li>
<li><a href="#whatsapp">WhatsApp en gemiste oproepen</a></li>
<li><a href="#ai">AI en menselijke controle</a></li>
<li><a href="#app">Mobiele app, pushmeldingen en toestemmingen</a></li>
<li><a href="#delen">Met wie delen wij gegevens?</a></li>
<li><a href="#doorgifte">Doorgifte buiten de EER</a></li>
<li><a href="#bewaren">Bewaartermijnen en verwijdering</a></li>
<li><a href="#beveiliging">Beveiliging</a></li>
<li><a href="#rechten">Uw rechten</a></li>
<li><a href="#verzoek">Privacyverzoek of accountverwijdering</a></li>
<li><a href="#cookies">Website en lokale opslag</a></li>
<li><a href="#wijzigingen">Wijzigingen</a></li>
<li><a href="#contact-blok">Contact</a></li></ol></nav></div>
<div class="smal doc-body">
<h2 id="wie-zijn-wij">1. Wie zijn wij?</h2>
<p><strong>Mawuli Business, handelend onder de naam Lead Winner</strong>, levert zakelijke AI-klantenservice, WhatsApp-automatisering en software voor klantcontact. Wij zijn gevestigd in Nederland. U kunt ons bereiken via <a href="mailto:info@leadwinner.nl">info@leadwinner.nl</a>.</p><p>Deze verklaring geldt voor leadwinner.nl, de Lead Winner-webapp en mobiele app (waaronder iOS), en de bijbehorende dienstverlening. Niet elk aangesloten bedrijf gebruikt alle hieronder beschreven functies.</p>

<h2 id="voor-wie">2. Voor wie geldt deze verklaring?</h2>
<ul class="lijst"><li>Websitebezoekers en personen die rechtstreeks contact met ons opnemen.</li><li>Zakelijke klanten, hun contactpersonen en bevoegde gebruikers van de app.</li><li>Eindklanten en aanvragers van aangesloten bedrijven, bijvoorbeeld bij WhatsApp-contact, een aanvraag, een gemiste oproep of een afspraak.</li></ul>

<h2 id="rollen">3. Wie is verantwoordelijk voor uw gegevens?</h2>
<p>Voor onze eigen website, zakelijke administratie, ondersteuning, accountbeheer voor zover wij de doelen daarvan bepalen en beveiliging van onze dienstverlening is Mawuli Business verwerkingsverantwoordelijke.</p><p>Voor klantgesprekken, aanvragen, afspraken en andere gegevens die wij in opdracht van een aangesloten bedrijf verwerken, is dat bedrijf in beginsel verwerkingsverantwoordelijke en Lead Winner verwerker. Wij verwerken die gegevens volgens de instructies en verwerkersafspraken met het bedrijf. Raadpleeg ook de eigen privacyverklaring van dat bedrijf.</p>

<h2 id="gegevens">4. Welke gegevens verwerken wij?</h2>
<ul class="lijst"><li><strong>Zakelijke accounts:</strong> naam indien opgegeven, e-mailadres, bedrijfsgegevens, rol, authenticatiegegevens, sessies en voorkeuren.</li><li><strong>Contact en administratie:</strong> contactgegevens, correspondentie, contract- en factuurgegevens voor zover van toepassing.</li><li><strong>Klantcontact:</strong> naam, telefoonnummer, WhatsApp-identificatie, eventueel e-mailadres, gespreksinhoud en bijlagen (zoals foto's, documenten, video of spraakberichten), berichtstatus, tijdstippen, gespreksstatus en verzend- en ontvangstgegevens.</li><li><strong>Aanvragen:</strong> contact- en adresgegevens, antwoorden op intakevragen, foto's, toestemmingsregistraties indien van toepassing, status, prioriteit en opvolghistorie.</li><li><strong>Gemiste oproepen:</strong> telefoonnummers, tijdstip, oproepstatus, technische oproep-ID en opvolgstatus, voor bedrijven die deze functie gebruiken.</li><li><strong>Afspraken en koppelingen:</strong> afhankelijk van de integratie, beschikbaarheid, afspraakgegevens, dienst, klantcontactgegevens, afspraakidentificatie en persoonlijke afspraaklinks.</li><li><strong>AI en statistieken:</strong> automatisch gegenereerde antwoorden, samenvattingen, voorgestelde vervolgstappen, overdrachtsstatussen en gebruiksstatistieken zoals aantallen gesprekken en geschatte tijdsbesparing.</li><li><strong>Technische gegevens:</strong> IP-adres, browser- of apparaatgegevens, appversie voor zover beschikbaar, technische fouten, toegangs- en beveiligingslogboeken en meldingsgegevens.</li></ul><p>Gegevens komen van uzelf, het aangesloten bedrijf, gekoppelde communicatie- en afsprakensystemen en uit de werking van de dienst. Verstrek alleen gegevens die nodig zijn. Lead Winner is niet bedoeld voor medische dossiers of medische advisering; deel geen gevoelige persoonsgegevens tenzij daarvoor een specifieke, rechtmatige en passende inrichting is afgesproken.</p>

<h2 id="doeleinden">5. Waarom gebruiken wij deze gegevens?</h2>
<ul class="lijst"><li>De dienst leveren: inloggen, klantvragen beantwoorden, aanvragen verwerken, afspraken ondersteunen en gemiste oproepen opvolgen.</li><li>Medewerkers informeren wanneer menselijke aandacht nodig is, gesprekken beheren en inzicht geven in de dienstverlening.</li><li>Zakelijke klanten ondersteunen, de dienstverlening administreren en factureren.</li><li>Systemen beveiligen, misbruik voorkomen, storingen oplossen en de werking controleren.</li><li>Wettelijke verplichtingen nakomen.</li></ul><p>Wij verkopen geen persoonsgegevens en gebruiken klantgesprekken niet voor eigen advertentiedoeleinden. Gegevens die wij namens bedrijven verwerken worden niet voor eigen onverenigbare doeleinden gebruikt.</p>

<h2 id="rechtsgronden">6. Op welke grondslag verwerken wij?</h2>
<p>Voor onze eigen verwerking baseren wij ons, afhankelijk van het doel, op uitvoering van een overeenkomst of aangevraagde precontractuele stappen (dienstverlening), gerechtvaardigd belang (zakelijk contact, beveiliging, ondersteuning en fraudepreventie, na afweging van belangen), wettelijke verplichtingen (zoals administratie) of toestemming wanneer vereist. U kunt toestemming op ieder moment intrekken; eerdere rechtmatige verwerking blijft geldig.</p><p>Voor gegevens die wij namens een bedrijf verwerken bepaalt dat bedrijf de grondslag. Accountgegevens zijn nodig om beveiligde toegang te geven; zonder deze gegevens kan een gebruiker niet inloggen. Optionele toestemmingen zoals pushmeldingen en cameratoegang zijn niet vereist voor de overige functies.</p>

<h2 id="whatsapp">7. WhatsApp en gemiste oproepen</h2>
<p>Als een bedrijf WhatsApp koppelt, ontvangt en verzendt Lead Winner berichten via het WhatsApp Business Platform van Meta. Bevoegde medewerkers kunnen hun gesprekken bekijken, overnemen en beantwoorden, ook via WhatsApp Business. Voor bedrijven met gemiste-oproepopvolging kan Lead Winner na een gemiste oproep een WhatsApp-bericht sturen, binnen de toepasselijke regels en toestemmingen.</p><p>Meta/WhatsApp en telefonieproviders verwerken gegevens voor de levering van hun diensten. Voor hun eigen verwerkingen gelden hun eigen privacyvoorwaarden. Bij een WhatsApp-link op onze website opent WhatsApp; u bepaalt zelf of u het bericht verzendt.</p>

<h2 id="ai">8. AI en menselijke controle</h2>
<p>Lead Winner gebruikt AI om klantvragen te begrijpen, antwoorden op te stellen, relevante gesprekscontext te verwerken, aanvragen samen te vatten en een medewerker in te schakelen wanneer dat nodig is. Voor deze functies kunnen relevante berichtinhoud, bedrijfsinformatie, instructies en afspraak- of aanvraagcontext worden doorgegeven aan externe AI-dienstverleners. Dit gebeurt voor de dienstverlening en conform de toepasselijke afspraken en vereiste toestemmingen. Een actueel overzicht van AI-dienstverleners en toepasselijke waarborgen is beschikbaar via ons privacycontact.</p><p>AI kan fouten maken. Medewerkers kunnen antwoorden beoordelen, gesprekken overnemen en de AI pauzeren of hervatten. Prioriteitslabels kunnen de volgorde van opvolging beïnvloeden. De dienst is niet bedoeld om zonder menselijke tussenkomst besluiten met rechtsgevolgen of vergelijkbare aanmerkelijke gevolgen te nemen. Wilt u menselijke beoordeling, neem dan contact op met het betrokken bedrijf.</p>

<h2 id="app">9. Mobiele app, pushmeldingen en toestemmingen</h2>
<ul class="lijst"><li><strong>Pushmeldingen:</strong> wanneer u deze inschakelt, verwerkt Lead Winner een push-token, de koppeling met uw account en bedrijf, meldingsvoorkeuren en verzendgegevens om meldingen via Apple Push Notification service (APNs) te bezorgen. Een melding kan een korte samenvatting van een klantvraag bevatten en zichtbaar zijn op het toegangsscherm. U kunt meldingen in de app of de instellingen van uw toestel uitschakelen; stel daar ook de voorvertoning in.</li><li><strong>Badges:</strong> het app-icoon kan het aantal openstaande acties tonen.</li><li><strong>Face ID of toestelcode:</strong> indien u lokale appbeveiliging gebruikt, controleert iOS uw identiteit. Lead Winner ontvangt het resultaat van de controle, niet uw gezichtsscan of biometrisch sjabloon. U beheert de toegang in de app en de toestelinstellingen.</li><li><strong>Camera en foto's:</strong> wanneer de betreffende functie beschikbaar is, vraagt de app toegang om door u gekozen foto's aan een aanvraag toe te voegen. U kunt de toestemming via de toestelinstellingen wijzigen.</li><li><strong>Lokale opslag:</strong> de app bewaart sessie- en instellingsgegevens om u ingelogd te houden en uw voorkeuren te onthouden.</li></ul>

<h2 id="delen">10. Met wie delen wij gegevens?</h2>
<p>Wij delen gegevens voor zover nodig voor de hierboven beschreven doelen met bevoegde gebruikers van het betrokken bedrijf, en met technische dienstverleners. Afhankelijk van de gebruikte functies gaat het om:</p><ul class="lijst"><li><strong>Vercel:</strong> hosting van websites en applicaties.</li><li><strong>Supabase:</strong> database, authenticatie, opslag en backendfuncties.</li><li><strong>n8n:</strong> geautomatiseerde verwerking en koppelingen.</li><li><strong>Meta/WhatsApp:</strong> zakelijke berichten; <strong>Telnyx</strong> of andere betrokken telefonieproviders: oproepgebeurtenissen.</li><li><strong>Externe AI-dienstverleners:</strong> verwerking van relevante context voor AI-antwoorden en samenvattingen.</li><li><strong>Apple:</strong> bezorging van pushmeldingen aan iOS-apparaten.</li><li><strong>Afspraken- en agenda-aanbieders:</strong> bijvoorbeeld Google Calendar, SumUp of Fresha, indien het bedrijf deze koppelingen gebruikt.</li><li><strong>Google Fonts:</strong> levering van lettertypen op deze website.</li><li>Bevoegde instanties wanneer wij wettelijk verplicht zijn gegevens te verstrekken.</li></ul><p>Wij verlangen van verwerkers een passend en gelijkwaardig beschermingsniveau, beperking tot de afgesproken doeleinden en passende beveiliging. Waar leveranciers als zelfstandig verantwoordelijke optreden, gelden daarnaast hun eigen privacyverklaringen. U kunt de actuele leverancierslijst bij ons opvragen.</p>

<h2 id="doorgifte">11. Doorgifte buiten de EER</h2>
<p>Leveranciers kunnen gegevens buiten de Europese Economische Ruimte verwerken, ook wanneer opslag in de EU plaatsvindt. Waar van toepassing gebruiken wij de door de AVG toegestane doorgiftemechanismen, zoals een adequaatheidsbesluit of standaardcontractbepalingen, met aanvullende waarborgen indien nodig. U kunt informatie over de betrokken landen en waarborgen of een kopie daarvan opvragen via ons privacycontact.</p>

<h2 id="bewaren">12. Bewaartermijnen en verwijdering</h2>
<p>Wij bewaren gegevens niet langer dan noodzakelijk voor de dienstverlening, beveiliging en wettelijke verplichtingen. De duur hangt af van het type gegevens, het doel en de afspraken met het aangesloten bedrijf.</p><ul class="lijst"><li><strong>Gesprekken, aanvragen, afspraken en bijlagen:</strong> zolang nodig voor afhandeling en opvolging en binnen de met de verantwoordelijke afgesproken termijnen.</li><li><strong>Accounts en meldingsregistraties:</strong> zolang nodig voor de actieve dienstverlening, toegangsbeheer en afhandeling van beëindiging; meldingsregistraties worden niet langer bewaard dan nodig voor bezorging en beheer.</li><li><strong>Technische logs:</strong> beperkt tot de periode nodig voor foutanalyse, veiligheid, controle en eventuele incidentafhandeling.</li><li><strong>Zakelijke administratie:</strong> gedurende de toepasselijke wettelijke bewaartermijn.</li></ul><p>Na beëindiging van een klantrelatie verwijderen of retourneren wij gegevens volgens de verwerkersafspraken en wettelijke verplichtingen. Reservekopieën kunnen nog tijdelijk gegevens bevatten totdat de toepasselijke back-upcyclus is verstreken. Vraag de concrete bewaartermijn voor uw situatie bij ons of het betrokken bedrijf op.</p>

<h2 id="beveiliging">13. Beveiliging</h2>
<p>Wij nemen technische en organisatorische maatregelen om gegevens te beschermen, waaronder versleutelde verbindingen, persoonlijke accounts, rolgebonden toegangsrechten, mogelijkheden voor multifactorauthenticatie, scheiding van bedrijfsgegevens, afgeschermde klantbestanden en beveiligingscontroles. Geen enkel systeem is volledig risicovrij. Meld een vermoeden van een datalek via <a href="mailto:info@leadwinner.nl">info@leadwinner.nl</a>.</p>

<h2 id="rechten">14. Uw rechten</h2>
<p>Onder de AVG kunt u, afhankelijk van de situatie, inzage, correctie, verwijdering, beperking, gegevensoverdraagbaarheid en bezwaar tegen verwerking vragen. U kunt toestemming intrekken en een klacht indienen bij de <a href="https://autoriteitpersoonsgegevens.nl/">Autoriteit Persoonsgegevens</a> of een andere bevoegde toezichthouder.</p>

<h2 id="verzoek">15. Privacyverzoek of accountverwijdering</h2>
<p>Mail <a href="mailto:info@leadwinner.nl">info@leadwinner.nl</a> voor een privacyverzoek, het intrekken van toestemming of het verzoek uw Lead Winner-account en bijbehorende persoonsgegevens te verwijderen. Vermeld om welk account of bedrijf het gaat. Wij kunnen uw identiteit verifiëren en reageren in beginsel binnen één maand. Bij een wettelijk toegestane verlenging informeren wij u daarover.</p><p>Wanneer uw verzoek klantgegevens betreft die wij namens een aangesloten bedrijf verwerken, ondersteunen wij dat bedrijf bij de afhandeling. Verwijdering van de app zelf verwijdert niet automatisch uw account, bedrijfsgegevens of gesprekken. Wettelijk verplichte gegevens kunnen na een verwijderingsverzoek bewaard blijven.</p>

<h2 id="cookies">16. Website en lokale opslag</h2>
<p>Leadwinner.nl gebruikt geen eigen advertentiecookies of trackingpixels. De website wordt gehost bij Vercel en laadt lettertypen via Google Fonts; daarbij kunnen IP-adres en technische browsergegevens worden verwerkt. Voor de zakelijke webapp en mobiele app is lokale opslag van sessies en voorkeuren nodig voor het functioneren van de dienst.</p>

<h2 id="wijzigingen">17. Wijzigingen</h2>
<p>Deze verklaring wordt bijgewerkt wanneer de dienstverlening of gegevensverwerking wijzigt. De actuele versie staat op <a href="https://leadwinner.nl/privacy">leadwinner.nl/privacy</a>. Bij belangrijke wijzigingen informeren wij betrokkenen waar nodig.</p>

<h2 id="contact-blok">18. Contact</h2>
<div class="contactblok"><span class="naam">Mawuli Business · Lead Winner</span><p>E-mail: <a href="mailto:info@leadwinner.nl">info@leadwinner.nl</a><br>Telefoon: <a href="tel:+31613320233">+31 6 13 32 02 33</a></p></div>
</div></section></main>`;
    html = html.replace(/<main>[\s\S]*?<\/main>/, () => policy).replace("Slimme websites en systemen voor installatiebedrijven", "AI-klantenservice voor bedrijven op WhatsApp");
  }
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
    "['customer','Kan ik mijn afspraak naar donderdag verplaatsen?'],['ai','Ik zie je afspraak van dinsdag om 14.00 uur. Donderdag om 15.30 uur is er plek. Zal ik je afspraak verplaatsen?'],['customer','Ja, graag!'],['ai','Gelukt! Je afspraak staat nu op donderdag om 15.30 uur. Tot dan!']"
  ],
  [
    "Een nieuwe aanvraag krijgt vorm.",
    "Afspraak verplaatsen"
  ],
  [
    "De klant zoekt een airco in Arnhem. De assistent vraagt door om de aanvraag voor te bereiden.",
    "De klant wil de afspraak naar donderdag verplaatsen."
  ],
  [
    "owner:'AI-assistent',next:'De assistent verzamelt de benodigde informatie. Jij hoeft deze eerste vragen niet zelf te stellen.'",
    "owner:'AI-assistent',next:'De AI controleert de gekoppelde agenda.'"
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
for (const asset of ["leadwinner-mark.webp", "og-preview.png", "inkomend.mp3", "terugbellen.mp3"]) {
  copyFileSync(new URL(asset, input), new URL(asset, output));
}
const page = readFileSync(new URL("index.html", output), "utf8");
if (!page.includes('property="og:image"') || !page.includes("Lead Winner") ||
    page.includes("VAN DE") || page.includes("KLIMAATTECH")) {
  throw new Error("Lead Winner website validation failed");
}
// Retain the interactive WhatsApp demo and its existing illustrative content.
const callStyles = `<style>
#callScreen[hidden],.conversation[hidden]{display:none!important}
#callScreen{background:radial-gradient(ellipse at 50% 24%,#154e59,transparent 58%),linear-gradient(155deg,#102a42,#080f22);color:white;display:flex;flex-direction:column;justify-content:center;text-align:center;align-items:center;padding:25px 14px;min-width:0;--accent:#70f5c5}
#callScreen[data-who="customer"]{--accent:#abbeff}
#callState{font-size:12px;color:#cfebef;letter-spacing:.03em;font-variant-numeric:tabular-nums}
.receiver{display:grid;place-items:center;width:66px;height:66px;border-radius:50%;background:var(--accent);color:#082137;margin:23px 0 19px;position:relative;transition:background .3s}
.receiver:before,.receiver:after{content:'';position:absolute;inset:0;border:1px solid var(--accent);border-radius:50%;animation:ringOut 2s infinite}
.receiver:after{animation-delay:1s}
@keyframes ringOut{from{opacity:.65}to{transform:scale(1.65);opacity:0}}
#speaker{font-size:21px;letter-spacing:-.04em}
.soundBars{display:flex;align-items:center;justify-content:center;gap:3px;height:58px;width:100%;overflow:hidden}
.soundBars i{width:3px;max-width:1%;border-radius:4px;background:var(--accent);height:var(--bar);animation:speak .65s ease-in-out infinite alternate;animation-delay:var(--delay)}
@keyframes speak{0%,55%{transform:scaleY(.16)}30%{transform:scaleY(.65)}100%{transform:scaleY(1)}}
#callScreen.still * ,#callScreen.still .receiver:before,#callScreen.still .receiver:after{animation-play-state:paused}
#callScreen.idle .soundBars i{height:3px}#callScreen.finished .receiver{background:#ff8989;transform:rotate(135deg)}#callScreen.finished .receiver:before,#callScreen.finished .receiver:after{display:none}
#spoken{font-size:16px;line-height:1.45;max-width:345px;min-height:5.8em;text-wrap:balance;margin:0 auto}
#toggleCall{background:#36e6ae;border:0;color:#09213a;font-weight:700;cursor:pointer;font-size:13px;border-radius:30px;padding:12px 20px}
@media(max-width:700px){.scenarios{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:100%}}
@media(prefers-reduced-motion:reduce){.soundBars i,.receiver:before,.receiver:after{animation:none}}
</style>`;
const callMarkup = `<div id="callScreen" hidden aria-label="Animatie van een telefoongesprek">
<div id="callState"></div>
<div class="receiver" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M6 2H4C2.8 2 2 3 2 4.2A20 20 0 0 0 19.8 22c1.2 0 2.2-.8 2.2-2v-3a2 2 0 0 0-1.6-2l-3.6-.8a2 2 0 0 0-1.8.5l-1.6 1.6a16 16 0 0 1-5.7-5.7L9.3 9a2 2 0 0 0 .5-1.8L9 3.6A2 2 0 0 0 7 2Z"/></svg></div>
<strong id="speaker"></strong><div class="soundBars" aria-hidden="true">${Array.from({length:37},(_,i)=>'<i style="--bar:'+Math.round(6+36*Math.sin(i*Math.PI/36)**2)+'px;--delay:-'+(i*137%1111)+'ms"></i>').join('')}</div>
<p id="spoken" aria-live="polite"></p><audio id="demoAudio" preload="none"></audio><button type="button" id="toggleCall">▶  Beluister gesprek</button><small style="margin-top:12px;color:#c1d5df">Demo met twee AI-stemmen</small></div>`;
const callJS = `
const el=id=>document.getElementById(id),screenCall=el('callScreen'),toggle=el('toggleCall');
const player=el('demoAudio');
function selectCall(on){
 player.onplaying=player.onpause=player.ontimeupdate=player.onended=player.onwaiting=player.onerror=null;
 player.pause();
 el('replay').hidden=on;
 document.querySelector('.conversation').hidden=on;screenCall.hidden=!on;
 el('medium').textContent=on?'Telefoon':'WhatsApp';
}
function runCall(lines,outbound){
 const ringing=outbound?'Uitgaande oproep':'Inkomende oproep';
 const times=outbound?[0, 350, 7510, 9050, 13030, 16940, 20000, 22250]:[0, 350, 5040, 8350, 11450, 13710, 17880, 19180];
 let last=-1,playing=false;
 player.src=outbound?'/terugbellen.mp3':'/inkomend.mp3';
 function paint(){
 const ms=player.currentTime*1000;
 const done=player.ended,step=done?8:times.filter(t=>ms>=t).length-1;
 const seconds=Math.floor(ms/1000);
 el('callState').textContent=(done?'Gesprek beëindigd':!step?ringing:playing?'Verbonden':'Gepauzeerd')+' · 00:'+String(seconds).padStart(2,'0');
 toggle.textContent=done?'↻  Opnieuw afspelen':!player.paused?'Ⅱ  Pauzeren':ms?'▶  Verder luisteren':'▶  Beluister gesprek';
 screenCall.classList.toggle('still',!playing);
 if(last===step)return;
 last=step;
 const [role,line]=lines[step-1]||['ai',done?'De aanvraag staat klaar voor je team.':outbound?'Nieuwe offerteaanvraag. De AI belt de aanvrager.':'De AI-telefoniste neemt op.'];
 screenCall.dataset.who=role;
 screenCall.classList.toggle('idle',!step||done);
 screenCall.classList.toggle('finished',done);
 el('speaker').textContent=done?'Gesprek afgerond':!step?'Jouw bedrijf':role==='customer'?(outbound?'Aanvrager':'Beller'):'AI-telefoniste';
 el('spoken').textContent=line;
 el('status').textContent=done?'Gesprek afgerond':!step?ringing:'In gesprek';
 if(outbound){
  el('summary-title').textContent=done?'Aanvraag gekwalificeerd':'Offerte voor een airco';
  el('summary-text').textContent=step<4?'De aanvrager wil direct gebeld worden.':'Slaapkamer van 20 m² in Arnhem.'+(step>=6?' Gewenste plaatsing binnen een maand.':'');
  el('next').textContent=done?'Je team kan een offerte voorbereiden.':'De AI vraagt naar de ruimte, locatie en planning.';
  return;
 }
 el('summary-title').textContent=step<2?'Inkomend gesprek':'Airco voor een slaapkamer';
 el('summary-text').textContent=step<2?'De AI-telefoniste neemt de telefoon aan.':step<4?'De beller wil een airco laten plaatsen.':'Slaapkamer van ongeveer 20 m²'+(step>=6?' in Arnhem.':'.');
 el('next').textContent=step<4?'De telefoniste vraagt naar de grootte van de kamer.':step<6?'De telefoniste vraagt naar de plaats van installatie.':'Het team kan de aanvraag beoordelen.';
 }
 player.ontimeupdate=paint;
 player.onplaying=()=>{playing=true;paint()};
 player.onpause=player.onwaiting=player.onended=()=>{playing=false;paint()};
 const fail=()=>{playing=false;paint();toggle.textContent='Opnieuw proberen';el('callState').textContent='Audio kon niet laden'};
 player.onerror=fail;
 toggle.onclick=()=>{
  if(!player.paused){player.pause();return}
  if(player.error)player.load();
  if(player.ended)player.currentTime=0;
  player.play().catch(err=>{if(err.name!=='AbortError'&&player.onerror===fail)fail()});
  paint()
 };
 paint();
}
`;

const demo = page
.replace('<button data-scenario="hulp"', '<button data-scenario="lead" aria-pressed="false">Lead bellen</button><button data-scenario="hulp"')
.replace('const scenarios={', "const scenarios={lead:{owner:'AI-telefoniste',messages:[['ai','Goedemiddag, ik ben de AI-assistent van de installateur. Je vroeg een offerte aan voor een airco. Komt het uit?'],['customer','Ja hoor, prima.'],['ai','Hoe groot is de ruimte en waar wil je de airco laten plaatsen?'],['customer','In mijn slaapkamer in Arnhem, zo’n twintig vierkante meter.'],['ai','Wanneer wil je de airco laten installeren?'],['customer','Het liefst binnen een maand.'],['ai','Dank je! Ik geef je wensen door aan het team voor de offerte.']]},")
.replace('box.append(e)', `box.append(e);
if(key==='vraag'){
 if(i===1){
  el('summary-text').textContent='Donderdag om 15.30 uur is beschikbaar.';
  el('next').textContent='De AI wacht op akkoord van de klant.';
 }else if(i===2){
  el('next').textContent='De klant heeft bevestigd. De AI werkt de agenda bij.';
 }else if(i===3){
  status.textContent='Afgehandeld door AI';
  el('summary-title').textContent='Afspraak verplaatst';
  el('summary-text').textContent='Van dinsdag om 14.00 uur naar donderdag om 15.30 uur.';
  el('next').textContent='Agenda bijgewerkt en klant geïnformeerd. Je hoeft niets te doen.';
 }
}`)
.replace('setTimeout(append,i*1000)',"setTimeout(append,key==='vraag'?[0,1500,5000,6500][i]:i*1000)")
.replace('</head>',callStyles+'</head>')
.replace('<div class="conversation">',callMarkup+'<div class="conversation">')
.replace('const scenarios=',callJS+'const scenarios=')
.replace('const reduced=matchMedia', "if(voice){runCall(s.messages,key==='lead');return}const reduced=matchMedia")

.replaceAll("Jouw AI-klantenservice op WhatsApp","AI-telefoniste en WhatsApp-klantenservice")
.replace("Is jouw bedrijf bereikbaar via WhatsApp?", "Je klant belt of stuurt een bericht.")
.replace("Eén gesprek. Alles bij de hand.", "Kies een voorbeeldgesprek.")
.replace(/<article class="feature"><span class="icon" aria-hidden="true">↙[\s\S]*?<\/article>/,'<article class="feature"><h3>De AI-telefoniste neemt op.</h3><p>Ze praat met de beller, beantwoordt vragen en verzamelt de informatie die je nodig hebt.</p><a href="/ai-receptionist.html">Meer over de AI-telefoniste →</a></article>')
.replace(/<details><summary>Zit opvolging van gemiste oproepen[\s\S]*?<\/details>/,'<details><summary>Hoe werkt de AI-telefoniste?</summary><p>Ze neemt de telefoon op en praat met je klanten. Samen bepalen we wanneer ze opneemt en welke vragen jij zelf wilt behandelen.</p></details>')
.replace('een gemiste oproep','een telefoongesprek')
.replace('Gemiste oproep</button>', 'AI-telefoniste</button>')
.replace(/oproep:\{messages:.*?\},hulp:/, "oproep:{messages:[['ai','Goedemiddag, je spreekt met de AI-telefoniste. Waarmee kan ik je helpen?'],['customer','Plaatsen jullie ook airco’s in slaapkamers?'],['ai','Ja, dat doen we. Hoe groot is de ruimte?'],['customer','Ongeveer twintig vierkante meter.'],['ai','Dank je. In welke plaats wil je de airco laten installeren?'],['customer','In Arnhem.'],['ai','Dank je. Ik geef je aanvraag door aan mijn collega.']],title:'Airco voor een slaapkamer',text:'De beller zoekt een airco voor een slaapkamer van ongeveer 20 m².',owner:'AI-telefoniste',next:'De telefoniste vraagt naar de plaats van installatie.'},hulp:")
.replace('<small>KANAAL</small>WhatsApp','<small>KANAAL</small><span id="medium">WhatsApp</span>')
.replace('box.replaceChildren();', "box.replaceChildren();const voice=key==='oproep'||key==='lead';selectCall(voice);")
.replace("show('vraag');", "const kanaal=new URLSearchParams(location.search).get('kanaal');show(kanaal==='lead'?'lead':kanaal==='telefoon'?'oproep':'vraag');")
.replace('Illustratieve productdemo, geen live chat.', 'De belvoorbeelden gebruiken synthetische stemmen.')
.replace('Jouw AI-klantenservice op WhatsApp','AI-telefoniste en WhatsApp-klantenservice')
.replace('Gespreksdemo | Lead Winner','Gespreksdemo | Lead Winner');
if (/gemiste oproep|niet opgenomen|oproep net niet/i.test(demo)) throw Error('Legacy call example remains');
writeFileSync(new URL("demo.html", output), demo.replace('<title>Lead Winner — AI-telefoniste en WhatsApp-klantenservice</title>', '<title>Gespreksdemo | Lead Winner</title>').replaceAll('href="#"', 'href="/"').replace('property="og:url" content="https://leadwinner.nl/"', 'property="og:url" content="https://leadwinner.nl/demo.html"').replace('<head>', '<head><meta name="robots" content="noindex">'));
for (const [file, contents] of Object.entries(agencyPages())) writeFileSync(new URL(file, output), contents.replace("Lees een voorbeeldgesprek","Bekijk de belanimatie"));
console.log("Lead Winner agency website and original privacy notice built");

