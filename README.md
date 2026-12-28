# Gero masažo namai – svetainės atnaujinimo demonstracija

Tai „Gero masažo namai“ (Vytauto g. 27A, Marijampolė) svetainės atnaujinimo demonstracinė versija, sukurta su React, TypeScript, Vite, Tailwind CSS ir Three.js.

> **Svarbu prieš viešinimą:** šioje demonstracijoje naudojamos iliustracinės nuotraukos, demonstracinis logotipas ir nepatvirtinti kainoraščio / programų laukai. Prieš perkeliant į tikrąjį domeną savininkai turi patvirtinti kontaktus, darbo laiką, paslaugų sąrašą, kainas, trukmes, nuotraukas, logotipą ir atsiliepimų įvertinimo šaltinį bei aktualumą (`4,9 iš 5, 153 atsiliepimai`). Demonstracinėje versijoje `index.html` įjungta `<meta name="robots" content="noindex, nofollow" />`.

## Vietinis paleidimas

```bash
npm install
npm run dev
```

Gamybinės versijos surinkimas ir peržiūra:

```bash
npm run build
npm run preview
```

## Projekto struktūra ir redagavimas

- `src/data/businessData.ts` – įmonės kontaktai, darbo laikas, nuorodos, logotipas (`logoUrl` – galima įrašyti tikro logotipo kelią), atsiliepimų pastaba ir DUK.
- `src/data/servicesData.ts` – redaguojamos 7 paslaugų kategorijos, SPA ritualų programų šablonai ir kainoraščio eilutės. Kainos bei trukmės rodomos tik tada, kai pažymėtas `confirmed: true` ir nurodyta reikšmė; kitu atveju automatiškai rodoma „Kaina ir trukmė derinama registracijos metu“.
- `src/components/SpaScene.tsx` – dinamiškai įkeliama Three.js 3D scena su WebGL atsarginiu vaizdu, `prefers-reduced-motion` palaikymu ir sustabdymu, kai scena nematoma.
- `src/lib/analytics.ts` – pasirenkama Google Analytics 4 integracija per `VITE_GA_MEASUREMENT_ID`. Kol nėra ID ir lankytojo sutikimo, joks analitikos scenarijus neįkeliamas.
- `public/favicon.svg` – demonstracinis lapo ir akmenų ženklas (naudojamas ir antraštėje / poraštėje per `BrandMark.tsx`).

## Cloudflare Workers Assets diegimas

Projektas paruoštas statiniam diegimui į `workers.dev` nekeičiant esamo domeno ar DNS:

- `wrangler.jsonc` nurodo `./dist` katalogą ir `single-page-application` apdorojimą.
- **Cloudflare Builds nustatymai:**
  - Build command: `npm run build`
  - Deploy command: `npx wrangler deploy`
  - Root directory: `/`
- Į GitHub nekelkite `node_modules` ir `dist`.

Rankinis diegimas per CLI (prisijungus su `npx wrangler login`):

```bash
npm run build
npx wrangler deploy
```

## Google Analytics 4 (GA4) ir Google Search Console

1. **GA4 integracija (pasirenkama):**
   - Sukurkite GA4 nuosavybę (Property) ir Web srautą (Data Stream), nukopijuokite matavimo ID (`G-XXXXXXXXXX`).
   - Įrašykite `VITE_GA_MEASUREMENT_ID="G-XXXXXXXXXX"` į `.env` arba Cloudflare Builds aplinkos kintamuosius.
   - Norėdami suteikti prieigą kitam asmeniui: GA4 *Admin* → *Account / Property Access Management* → *Add users* (įrašykite el. paštą ir pasirinkite *Viewer* arba *Editor* rolę).
   - Įvykiai siunčiami tik gavus sutikimą: `phone_click`, `service_select`, `booking_open` (be jokių asmens duomenų).
2. **Google Search Console patvirtinimas:**
   - Patvirtinus galutinį domeną, pašalinkite `<meta name="robots" content="noindex, nofollow" />` iš `index.html` ir pridėkite `<link rel="canonical" href="https://geromasazonamai.lt/" />`.
   - Google Search Console pasirinkite *Add property* → *Domain* (patvirtinimas per DNS TXT įrašą) arba *URL prefix* (HTML žyma arba GA4 susiejimas).
   - Paieškos sistemų pozicijos priklauso nuo daugelio išorinių ir turinio veiksnių, todėl konkrečios pozicijos nėra garantuojamos.
