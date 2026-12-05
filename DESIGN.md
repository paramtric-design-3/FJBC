---
name: FJBC
description: Ontwerp- en tekenwerk van Friso Commissaris. Woningen, details en parametrische modellen.
colors:
  bg: "#EAEAEA"
  ink: "#131313"
  ink-70: "rgba(19, 19, 19, .7)"
  ink-50: "rgba(19, 19, 19, .5)"
  ink-15: "rgba(19, 19, 19, .15)"
  dark: "#131313"
  accent: "#D5593E"
  green: "#4E6B4A"
  white: "#FFFFFF"
  media-empty: "#D6D6D6"
typography:
  footer-word:
    fontFamily: "BDO Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "37vw"
    fontWeight: 500
    lineHeight: 0.74
    letterSpacing: "-0.06em"
  display:
    fontFamily: "BDO Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.4rem, 4vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  service-title:
    fontFamily: "BDO Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 4.72vw, 5.4rem)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.015em"
  menu-link:
    fontFamily: "BDO Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 400
    lineHeight: 1.15
  lead:
    fontFamily: "BDO Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.4rem, 2vw, 2.2rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.005em"
  body-large:
    fontFamily: "BDO Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "BDO Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "BDO Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.35
  mono:
    fontFamily: "Geist Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.35
    fontFeature: "\"zero\" 0"
  mono-small:
    fontFamily: "Geist Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.7rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
rounded:
  hair: "2px"
  sm: "3px"
  md: "4px"
  lg: "6px"
  frame: "10px"
  dot: "50%"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "28px"
  "7": "32px"
  "8": "72px"
  gutter: "clamp(16px, 2.2vw, 32px)"
  col-gap: "20px"
  section: "14vh"
  section-large: "22vh"
components:
  button-primary:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.bg}"
    rounded: "{rounded.sm}"
    padding: "0 10px 0 14px"
    height: "38px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.bg}"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  filter-chip-active:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.bg}"
  tag:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "5px 9px"
  menu-link-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    rounded: "{rounded.hair}"
    padding: "4px 10px"
  product-media:
    backgroundColor: "{colors.media-empty}"
    rounded: "{rounded.md}"
  project-card:
    rounded: "{rounded.lg}"
    width: "clamp(220px, 24vw, 360px)"
---

# Design System: FJBC

Dit document legt vast hoe de FJBC-website eruitziet en werkt. Alle waarden komen uit de gebouwde site: [style.css](public/assets/css/style.css), [index.html](public/index.html), [shop.html](public/shop.html), [main.js](public/assets/js/main.js) en [intro.js](public/assets/js/intro.js). De tokens staan ook als CSS in [tokens.css](public/assets/css/tokens.css). Een bladerbare versie met voorbeelden staat op https://claude.ai/artifact/GGWufQzQuMLAw8SQi5N6nu.

## Overview

**Uitgangspunt: "Het tekenblad"**

De site gedraagt zich als een vel tekenpapier. De ondergrond is lichtgrijs (#EAEAEA), de tekst bijna zwart (#131313). Er is één accentkleur: oranje (#D5593E), uit het moodboard van Friso. Hoekmarkeringen, haarlijnen van 1 px en cijfers in Geist Mono verwijzen naar maatvoering en bestektekeningen.

Het beeld draagt de pagina. Renders en tekeningen staan groot, de interface blijft licht van gewicht. Beweging is traag en precies: panelen schuiven in 0,9 seconde met één vaste curve. De opbouw en interacties volgen het voorbeeld van kommakomma.is; teksten, logo en beeld zijn van FJBC.

Taal hoort bij het systeem. Elke tekst volgt de tone of voice van Friso, beschreven onder Do's and Don'ts.

**Kenmerken:**
- Lichtgrijze ondergrond, bijna zwarte tekst, één oranje accent.
- BDO Grotesk voor tekst, Geist Mono voor cijfers, maten, prijzen en jaartallen.
- Grid van 12 kolommen met een kolomafstand van 20 px.
- Haarlijnen in plaats van kaders; schaduw alleen op losse kaarten.
- Eén beweegcurve voor alles wat schuift.

## Colors

Het palet is neutraal met één warme kleur. Grijs en zwart dragen bijna alle vlakken; oranje markeert wat actief of aanklikbaar is.

### Primary
- **Moodboard-oranje** (#D5593E): hover van knoppen, actieve menulink, tags op kaarten, focusrand, de punt achter "FJBC" in de footer en het blok in de intro. Witte tekst op oranje haalt een contrast van 3,9:1. Dat is voldoende voor tekst vanaf 24 px of vet vanaf 18,5 px. De tags op 12 px halen de norm voor kleine tekst niet; zie Do's and Don'ts.

### Secondary
- **Moodboard-groen** (#4E6B4A): staat klaar in `:root` maar wordt nog niet gebruikt. Per project kan een eigen kleur worden ingesteld via `data-color` in de hero en de projectlijst. Groen en een donker blauwgrijs (#2F3A45) staan daar nu als voorbeeld.

### Neutral
- **Tekenpapier** (#EAEAEA): ondergrond van de hele site, het menu en de footer. Ook tekstkleur op donkere knoppen.
- **Inkt** (#131313): tekst, donkere knoppen, actieve filterknop, de hero-achtergrond voordat het beeld laadt. Contrast op tekenpapier: 15,4:1.
- **Inkt 70 %** (rgba(19,19,19,.7)): specificaties onder producten en het bijschrift bij het 3D-model. Contrast 6,3:1.
- **Inkt 50 %** (rgba(19,19,19,.5)): labels, nummers van diensten, inactieve dienstentitels. Contrast 3,4:1, dus alleen voor tekst vanaf 24 px of voor bijzaken.
- **Inkt 15 %** (rgba(19,19,19,.15)): haarlijnen tussen lijstregels, rand van filterknoppen, lijn boven het menu-onderdeel.
- **Wit** (#FFFFFF): tekst op beeld in de hero, tekst op oranje, ondergrond voor tekeningen die in hun geheel getoond worden.
- **Leeg beeldvlak** (#D6D6D6): achtergrond van een productbeeld zolang het niet geladen is.

**Regel: één accent.** Oranje komt alleen voor bij status (actief, hover, focus) en bij het merk. Het vult nooit een vlak groter dan een tag of een knop.

## Typography

**Tekstletter:** BDO Grotesk, Regular (400) en Medium (500), met Helvetica Neue en Arial als terugval.
**Cijferletter:** Geist Mono, Regular (400) en Medium (500), met ui-monospace en Menlo als terugval.

Beide letters zijn lokaal opgeslagen als woff2 in [assets/fonts](public/assets/fonts/) en vallen onder de SIL Open Font License. BDO Grotesk is een neutrale grotesk met een licht technisch karakter. Geist Mono geeft cijfers een vaste breedte, zodat jaartallen, prijzen en aantallen netjes onder elkaar staan. De nul zonder streep (`"zero" 0`) houdt cijfers rustig.

### Hiërarchie
- **Footerwoord** (500, 37vw, regelhoogte 0,74, spatiëring -0,06em): alleen "FJBC" onderaan, over de volle breedte.
- **Display** (400, clamp(2,4rem, 4vw, 4,6rem), regelhoogte 1): paginakoppen en de stelling op de homepage.
- **Dienstentitel** (500, clamp(2,6rem, 4,72vw, 5,4rem), regelhoogte 1,06): de vijf diensten. Op mobiel clamp(1,9rem, 8vw, 3rem).
- **Menulink** (400, 2,2rem, regelhoogte 1,15): de vijf links in het menu.
- **Intro** (400, clamp(1,4rem, 2vw, 2,2rem), regelhoogte 1,08): de openingszin in de hero, maximaal 17em breed.
- **Grote tekst** (400, 1,25rem, regelhoogte 1,4): lopende tekst in de introductie, de shop en juridische pagina's, maximaal 40em breed.
- **Basistekst** (400, 1rem, regelhoogte 1,5): standaard voor de body.
- **Label** (500, 0,875rem): eyebrows, de projectregel in de hero (in hoofdletters), omschrijvingen bij projecten en diensten (dan 400, regelhoogte 1,35).
- **Mono** (400, 0,875rem): jaartallen, prijzen, aantallen, specificaties, e-mailadres in de footer.
- **Mono klein** (400, 0,7rem, spatiëring 0,04em): sleutels boven de gereedschappen, in oranje, en de teller in de intro.

**Regel: cijfers in mono.** Een getal dat iets meet of telt staat in Geist Mono. Dat geldt voor jaartal, prijs, aantal, schaal en bestandsformaat.

**Regel: twee gewichten.** Alleen 400 en 500 worden gebruikt. Nadruk komt uit maat en kleur, niet uit vet.

## Layout

De pagina rust op een grid van 12 kolommen. De kolomafstand is 20 px. De zijmarge (`--gutter`) loopt mee met de schermbreedte: clamp(16px, 2,2vw, 32px). Tekst staat bij voorkeur in de rechterhelft, vanaf kolom 7, met het label links in kolom 1 tot 6.

Secties krijgen verticale ruimte in viewport-hoogte, zodat de verhouding gelijk blijft op elk scherm. De gangbare stappen zijn 14vh tussen secties en 20 tot 24vh rond de stelling en de afsluiting. Binnen een sectie gelden vaste stappen van 4, 8, 12, 16, 20, 28 en 32 px. Tussen productrijen in de shop staat 72 px.

Er zijn twee breekpunten. Onder 900 px valt het grid terug op één kolom, verdwijnt het beeld naast de diensten en staan alle diensten open. Onder 560 px toont de shop één product per rij in plaats van twee. Op desktop staan er drie naast elkaar.

De header staat vast bovenaan met 30 px ruimte en wisselt van zwart naar tekenpapier boven donkere secties (`data-header="dark"`). Onder de header ligt na het scrollen een vervaging van 8 px over 110 px hoogte. De hero blijft staan terwijl de inhoud eroverheen schuift. De footer ligt onder de pagina en komt tevoorschijn als de inhoud wegschuift.

## Elevation & Depth

De site is plat. Diepte komt uit lagen die over elkaar schuiven: de inhoud over de hero, de pagina opzij voor het menu, de pagina omhoog boven de footer. Schaduw komt alleen voor bij losse objecten die op de pagina lijken te liggen.

### Schaduwen
- **Kaart** (`0 30px 60px -30px rgba(0,0,0,.45)`): de voorste projectkaart.
- **Kaart erachter** (`0 20px 40px -24px rgba(0,0,0,.35)`): de twee kaarten in de stapel.
- **Label op kaart** (`0 8px 20px -6px rgba(0,0,0,.3)`): het projectlabel en de knop op de kaart.
- **Menukader** (`background: rgba(0,0,0,.3)`): verduistering van de pagina als het menu open is, met een hoek van 10 px.

**Regel: plat tenzij los.** Vaste onderdelen van de pagina krijgen geen schaduw. Alleen kaarten die schuin op de pagina liggen, krijgen er een.

## Shapes

Hoeken zijn klein en functioneel. De straal groeit met het formaat van het object: 2 px voor de actieve menulink en het pijlblokje in de knop, 3 px voor knoppen en tags, 4 px voor beeldvlakken en filterknoppen, 6 px voor projectkaarten en 10 px voor het menukader. Statusstippen zijn rond, 5 bij 5 px.

Lijnen zijn 1 px in Inkt 15 %. Ze scheiden regels in de projectlijst, het menu en de shopfilter. Het gereedschapsblok gebruikt hoekmarkeringen van 14 bij 14 px, linksboven en rechtsonder, zoals op een tekenblad. De projectkaarten liggen licht gedraaid: de voorste -2°, de label +5°, de knop -3°.

## Components

### Knoppen
- **Vorm:** 38 px hoog, hoek 3 px, tekst 0,95rem in Medium.
- **Standaard:** inkt met tekst in tekenpapier, binnenruimte 0 10px 0 14px.
- **Pijlblokje:** 16 bij 16 px, hoek 2 px, met een pijl naar rechts. Bij hover schuift de pijl eruit en een nieuwe erin, in 0,45 s.
- **Hover:** achtergrond wordt oranje in 0,3 s.
- **Focus:** rand van 2 px in oranje, 3 px buiten de knop.
- **Lichte variant:** dezelfde pijl in wit, als losse link op beeld in de hero.

### Filterknoppen (shop)
- **Vorm:** binnenruimte 8 bij 14 px, hoek 4 px, rand 1 px in Inkt 15 % als binnenschaduw.
- **Hover:** rand wordt inkt.
- **Actief:** inkt met tekst in tekenpapier, zonder rand. Het aantal staat erachter in mono.

### Tags
- Oranje met witte tekst, 0,75rem, hoofdletters, binnenruimte 5 bij 9 px, hoek 3 px. Op een productbeeld linksboven op 12 px. Op een projectkaart rechtsboven, 5° gedraaid, in de kleur van het project.

### Header
- Logo links, knop "Plan een gesprek" en menuknop rechts. Het logo is het FJBC-merk als masker, clamp(36px, 2,6vw, 52px) breed, in de huidige tekstkleur. De menuknop bestaat uit twee lijnen van 1,5 px die bij openen een kruis vormen.

### Menu
- Een paneel van maximaal 480 px rechts, onder de pagina. De pagina schuift 480 px naar links in 0,9 s en krijgt een donker kader. Links verschijnen na elkaar met 0,06 s vertraging. De actieve link en de link onder de muis krijgen een oranje vlak met witte tekst. Onder 900 px schuift de pagina niet; het menu verschijnt over de volle breedte en komt in 0,35 s op via dekking.

### Projectlijst en projectkaart
- Een lijst met haarlijnen ertussen. De actieve regel schuift 16 px naar rechts en krijgt een stip in de projectkleur. Links ervan ligt een stapel van drie kaarten in verhouding 4:5. De voorste kaart volgt de muis en de achterste kaarten waaieren uit bij hover. Bij een project met een 3D-model vervangt een draaibaar model de stapel.

### Dienstenlijst
- Vijf grote titels met een nummer in mono ervoor. De actieve dienst staat in inkt, de andere in Inkt 50 %. De omschrijving klapt open in 0,7 s. Rechts staat een beeld in verhouding 3:4 dat mee scrollt en wisselt per dienst. Op mobiel staan alle diensten open en wisselt er niets.

### Shopkaart
- Beeld in verhouding 4:5, hoek 4 px. Daaronder naam en prijs op één regel, specificatie in mono en een knop "Bestellen". Bij hover schaalt het beeld naar 104 % in 1,2 s. Tekeningen staan in hun geheel op wit met 10 % binnenruimte.

### Gereedschap
- Vier waarden naast elkaar, elk met een sleutel in oranje mono en een waarde in Medium, clamp(1,6rem, 2,6vw, 2,6rem). Hoekmarkeringen omsluiten elk vak.

### Footer
- Vier kolommen met labels in hoofdletters en Inkt 50 %. Daaronder het woord "FJBC" over de volle breedte met een oranje vierkante punt erachter. Op mobiel twee kolommen.

### Intro
- Eenmaal per sessie. Een oranje vierkant vouwt open, de letters F, J, B en C rollen op hun plek en het merk schuift naar het logo in de header. Een klik of Escape slaat de intro over. Bij `prefers-reduced-motion` staat het merk direct stil.

### Beweging
- **Hoofdcurve** (`cubic-bezier(.625, .05, 0, 1)`): menu, hero-overgang, woordwissel, knoppen, dienstenlijst.
- **Uitloopcurve** (`cubic-bezier(.16, 1, .3, 1)`): elementen die binnenkomen bij scrollen, kaarten en beelden.
- **Introcurve** (`cubic-bezier(.76, 0, .24, 1)`): alleen in de intro.
- **Duur:** 0,3 s voor kleur, 0,45 s voor kleine verschuivingen, 0,9 s voor panelen, 1,2 s voor de hero-overgang. Een hero-dia staat 6 s.
- **Binnenkomen:** 24 px omhoog en van 0 naar 1 dekking, in 1 s.
- Bij `prefers-reduced-motion` staan alle overgangen vrijwel op nul.

### Beeld
Renders en tekeningen moeten een minimale breedte halen. Het script [check-images.mjs](tools/check-images.mjs) controleert dit bij elke build.

| Gebruik | Minimale breedte | Aanbevolen export |
| --- | --- | --- |
| Hero, volle schermbreedte | 2560 px | 3840 × 2160 px |
| Projectkaart en -lijst | 1600 px | 2400 px breed |
| Beeld naast diensten | 1000 px | 1600 px breed |

Renders worden opgeslagen als JPEG met kwaliteit 85 tot 90, of als PNG. Tekeningen krijgen `data-fit="contain"` en staan dan in hun geheel op wit.

## Do's and Don'ts

### Tone of voice
Teksten zijn warm, beleefd en feitelijk: zakelijk maar persoonlijk. Ze denken mee en adviseren zonder stellig te zijn. "Het is verstandig om…" heeft de voorkeur boven "je moet…". Elke tekst noemt materiaal, maat of een technisch gegeven in plaats van sfeer: "eiken, 40 mm, geolied". Zinnen tellen maximaal twintig woorden en bevatten één gedachte. Lopende tekst heeft de voorkeur boven opsommingen. Er zijn geen uitroeptekens, geen emoji en geen verkooptaal.

Projectteksten volgen de volgorde materiaal, ruimte, gebruik en tellen maximaal 150 woorden. Adviezen en rapporten zijn in de derde persoon geschreven. Mails en social media spreken de lezer aan met je, formele instanties met u.

Woorden die passen: materiaal, maat, detail, licht, lijn, textuur, maken. Woorden die niet passen: uniek, innovatief, iconisch, beleving, state-of-the-art, luxe, oplossing, synergie, puur, voelbaar, mooi, sfeervol, ingetogen, dateert, voorziet in.

### Do:
- **Do** gebruik oranje (#D5593E) alleen voor status en merk.
- **Do** zet elk getal dat meet of telt in Geist Mono.
- **Do** scheid lijstregels met een haarlijn van 1 px in Inkt 15 %.
- **Do** gebruik de hoofdcurve `cubic-bezier(.625, .05, 0, 1)` voor alles wat schuift.
- **Do** lever renders aan op de minimale breedte uit de tabel hierboven.
- **Do** zet lopende tekst rechts in het grid, vanaf kolom 7.

### Don't:
- **Don't** gebruik Inkt 50 % voor tekst kleiner dan 24 px die gelezen moet worden. Het contrast is 3,4:1.
- **Don't** zet kleine witte tekst op oranje zonder te controleren of het nodig is. De tags op 12 px halen 3,9:1, onder de norm van 4,5:1.
- **Don't** voeg een derde letter of een vet gewicht toe.
- **Don't** geef vaste onderdelen van de pagina een schaduw.
- **Don't** gebruik grote hoeken. De grootste straal is 10 px.

### Open punten
Drie waarden staan nog los in de CSS in plaats van als token: Inkt 70 %, het lege beeldvlak (#D6D6D6) en wit. [tokens.css](public/assets/css/tokens.css) geeft ze een naam. Het is verstandig om [style.css](public/assets/css/style.css) later naar deze tokens te laten verwijzen. Groen staat in het palet maar heeft nog geen vaste rol.
