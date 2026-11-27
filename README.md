# POPKOP — website 2026

Nieuwe website voor [POPKOP](https://popkop.nl): Life Size Action Games voor evenementen en festivals.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules · Sanity (headless CMS)

## Starten

```bash
npm install
npm run dev
```

Open http://localhost:3000. Zonder Sanity-koppeling draait de site op de lokale content in `src/content/local.ts`.

## Pagina's

| Route | Bestand |
| --- | --- |
| `/` | `src/app/(site)/page.tsx` |
| `/games` | `src/app/(site)/games/page.tsx` |
| `/games/[slug]` | `src/app/(site)/games/[slug]/page.tsx` (Battle Blocks, Splash Attack, Blow Ball, Nightminton) |
| `/custom-games` | `src/app/(site)/custom-games/page.tsx` |
| `/over` | `src/app/(site)/over/page.tsx` |
| `/contact` | `src/app/(site)/contact/page.tsx` |
| `/juridische-verklaring` | `src/app/(site)/juridische-verklaring/page.tsx` |
| `/studio` | Sanity Studio (CMS) |

## Content en Sanity

Alle pagina's halen hun content op via `src/content/index.ts`:

- **Geen Sanity-project ingesteld** → lokale content uit `src/content/local.ts`.
- **Wel ingesteld** → content uit Sanity. Velden die daar nog leeg zijn vallen terug op de lokale content.

### Sanity koppelen

1. Maak een project aan op [sanity.io/manage](https://www.sanity.io/manage) (of `npx sanity init --env`).
2. Kopieer `.env.example` naar `.env.local` en vul `NEXT_PUBLIC_SANITY_PROJECT_ID` in.
3. Voeg bij het project onder **API → CORS origins** `http://localhost:3000` en je productiedomein toe (met credentials).
4. Herstart `npm run dev` en open http://localhost:3000/studio.

In de Studio staan drie soorten content (schema's in `src/sanity/schemaTypes/`):

- **Games**: naam, URL, titel over meerdere regels, labels, accentkleur, teksten, gegevens (spelers, oppervlak, duur), prijs, foto's en volgorde.
- **Testimonials**: quote, naam en organisatie.
- **Site-instellingen**: e-mail, Instagram, spelersteller, de drie quotes, juridische gegevens en fotocredits.

Pagina's worden elke 60 seconden ververst met nieuwe content uit Sanity (`revalidate` in `src/content/index.ts`).

## Contactformulier

Het formulier (`src/components/ContactForm.tsx`) verstuurt via een server action (`src/lib/contact.ts`) naar `CONTACT_WEBHOOK_URL`, bijvoorbeeld een Make- of Zapier-webhook die een mail stuurt. Zonder die variabele krijgt de bezoeker de vraag om direct naar info@popkop.nl te mailen.

## Design

- Tokens (kleuren, lijnen, schaduwen) staan bovenaan `src/app/globals.css`.
- Fonts: Poppins (koppen) en DM Sans (tekst), lokaal via `@fontsource`.
- Animaties: knoppen die indrukken bij hover, de poppenkop (`src/components/Mascot.tsx`) met zwiepend krulletje en knipoog bij hover, en kaarten die bij het scrollen op hun plek vallen (`.drop`). Alles staat stil als de bezoeker minder beweging heeft ingesteld.

## Nog in te vullen

- Juridische gegevens (bedrijfsnaam, adres, KvK, btw, toezichthouder) staan als `[PLACEHOLDER]` in `src/content/local.ts`.
