# FJBC

Website van FJBC. Statische HTML, CSS en JavaScript zonder build-stap of externe bibliotheken.

## Opbouw

De opbouw, het grid, de typografische hiërarchie en de interacties volgen het voorbeeld van kommakomma.is. Teksten, beeld en logo zijn van FJBC. Kleur en lettertypes komen uit het FJBC-moodboard: BDO Grotesk als basis, Geist Mono voor cijfers en labels, en oranje `#D5593E` als accent. Beide lettertypes vallen onder de SIL Open Font License.

```
public/
  index.html          homepage
  404.html            pagina voor onbekende adressen
  privacy.html        privacyverklaring
  assets/css/style.css  kleuren, maten en lettertypes staan bovenin onder :root
  assets/js/main.js     interacties, per onderdeel los te verwijderen
  assets/js/intro.js    intro met het logo, eenmaal per sessie
  assets/img/           beeld (eigen werk uit het moodboard, nog plaatshouders)
  assets/fonts/         BDO Grotesk en Geist Mono (woff2)
wrangler.jsonc        Cloudflare Workers-config, serveert de map public/
```

## Aanpassen

Projecten in de hero staan als `<figure class="hero__slide">` in `index.html`, met naam, jaartal en kleur als `data-`attributen. De projectlijst onder "Uitgelicht werk" werkt op dezelfde manier: `data-img` is het beeld op de kaart, `data-color` het kleurthema van dat project en `data-text` de korte omschrijving. Diensten, citaten en de footer staan als gewone HTML in dezelfde file. Teksten die nog vervangen moeten worden zijn als plaatshouder gemarkeerd, net als het e-mailadres `hallo@fjbc-commissaris.com` en de citaten.

## Intro

Bij het eerste bezoek in een sessie vouwt het oranje blok open, rollen de letters op hun plek en schuift het merk naar het logo in de header. Klikken of Escape slaat de intro over. Bij `prefers-reduced-motion` staat het merk direct stil. Opnieuw afspelen kan met `fjbcIntro(true)` in de console. Verwijderen: `intro.js`, de twee scriptregels in de `<head>` van `index.html` en het blok "intro" onderaan `style.css`.

## Lokaal bekijken

```
npx wrangler dev
```

Of zonder Cloudflare: `python3 -m http.server -d public` en open `http://localhost:8000`.

## Publiceren op Cloudflare

Build command: leeg laten. Deploy command: `npx wrangler deploy`. Production branch: `main`.
