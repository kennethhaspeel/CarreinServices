# Carrein Services

<div align="center">
  <img src="./app/Components/Afbeeldingen/logo.png" alt="Carrein Services" width="320">
  <p><strong>Professionele reiniging van meubels, interieurs en buitenruimtes</strong></p>
  <p>
    <a href="https://carreinservices.be">Website</a>
    ·
    <a href="https://github.com/kennethhaspeel/CarreinServices/issues">Issues</a>
  </p>
</div>

## Over dit project

De officiële website van **Carrein Services** in België. De applicatie presenteert de verschillende reinigingsdiensten, bedrijfsinformatie, klantcontact en een beveiligde workflow voor het opladen van foto's na een contactaanvraag.

## Diensten

- Stoffen en lederen zetels
- Stoelen
- Tapijten
- Matrassen
- Auto-interieurs
- Opritten en terrassen
- Tuinmeubilair
- Impregneren en bescherming

De website bevat daarnaast voor-en-na-resultaten, FAQ, algemene voorwaarden, privacy- en cookiebeleid en een overzicht van het bedrijf.

## Belangrijkste functies

- Responsive Next.js-interface voor desktop en mobiel
- Uitgebreide dienstenpagina's met specifieke informatie per reiniging
- Contactformulier met validatie en Cloudflare Turnstile
- E-mailbevestigingen via Resend
- Opslag van contactaanvragen in Cloudflare D1
- Persoonlijke, tokengebonden link om foto's op te laden
- Veilige afbeeldinguploads via ImageKit
- SEO-metadata en canonieke URL's per pagina
- WhatsApp- en directe contactmogelijkheden

## Tech stack

| Onderdeel | Technologie |
| --- | --- |
| Framework | Next.js 16 / App Router |
| UI | React 19, TypeScript |
| Authenticatie | Clerk |
| Styling | Tailwind CSS 4 |
| Formulieren | React Hook Form + Zod |
| Database | Cloudflare D1 |
| Afbeeldingen | ImageKit |
| E-mail | Resend |
| Beveiliging | Cloudflare Turnstile |
| Package manager | npm |

## Vereisten

- Node.js 20 of hoger
- npm
- Een Cloudflare-account met D1-database
- Een ImageKit-account
- Een Resend-account
- Een Cloudflare Turnstile-site en secret key
- Een Clerk-account voor productiegebruik

## Lokale installatie

1. Installeer de dependencies:

   ```bash
   npm install
   ```

2. Maak een lokaal `.env.local` bestand aan in de root van het project:

   ```dotenv
   APP_URL=http://localhost:3000

   NEXT_PUBLIC_TURNSTILE_SITEKEY=turnstile_site_key
   TURNSTILE_SECRET=turnstile_secret_key

   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=clerk_publishable_key
   CLERK_SECRET_KEY=clerk_secret_key

   RESEND_API_KEY=resend_api_key
   RESEND_FROM=Afzenderadres
   RESEND_TO=Ontvangstadres

   CLOUDFLARE_ACCOUNT_ID=cloudflare_account_id
   CLOUDFLARE_D1_DATABASE_ID=cloudflare_d1_database_id
   CLOUDFLARE_API_TOKEN=cloudflare_api_token

   IMAGEKIT_PUBLIC_KEY=imagekit_public_key
   IMAGEKIT_PRIVATE_KEY=imagekit_private_key
   IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/jouw_imagekit_id
   IMAGEKIT_ID=jouw_imagekit_id
   ```

3. Start de ontwikkelserver:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

> Gebruik nooit echte API-sleutels of wachtwoorden in commits, voorbeelden of screenshots. Een bestaand productie-secretsbestand moet als gevoelige gegevens worden behandeld en zo nodig onmiddellijk worden geroteerd.

## Scripts

| Commando | Beschrijving |
| --- | --- |
| `npm run dev` | Start de Next.js-ontwikkelserver |
| `npm run build` | Bouwt een productie-versie |
| `npm run start` | Start de productie-build |
| `npm run lint` | Voert ESLint uit |

## Belangrijkste routes

| Route | Doel |
| --- | --- |
| `/` | Homepage |
| `/diensten/stoffenzetel` | Stoffen zetels |
| `/diensten/lederenzetel` | Lederen zetels |
| `/diensten/stoelen` | Stoelen |
| `/diensten/tapijten` | Tapijten |
| `/diensten/matrassen` | Matrassen |
| `/diensten/autointerieur` | Auto-interieurs |
| `/diensten/oprittenterrassen` | Opritten en terrassen |
| `/diensten/tuinmeubilair` | Tuinmeubilair |
| `/voor-na` | Voor-en-na-resultaten |
| `/over-carrein` | Over het bedrijf |
| `/faq` | Veelgestelde vragen |
| `/contact` | Contactformulier |
| `/Upload/[token]` | Beveiligde uploadpagina |

## Projectstructuur

```text
app/
├── (pages)/          # Publieke en informatieve pagina's
├── Components/       # Gedeelde header, footer en layoutcomponenten
└── api/              # Contact-, database- en upload-API-routes
functions/
└── database.ts       # Cloudflare D1-functionaliteit
public/
└── images/           # Openbare afbeeldingen en iconen
```

## Workflow voor foto's

Na een contactaanvraag wordt een unieke contactrecord aangemaakt in Cloudflare D1. Het record krijgt een veilig, eenmalig gegenereerd uploadtoken dat gehasht wordt opgeslagen. De klant ontvangt in de bevestigingsmail een persoonlijke uploadlink.

De pagina controleert het type en de maximale grootte van de geselecteerde foto's en maakt via een server-side ImageKit-token een veilige upload mogelijk. Na registratie wordt een melding naar het bedrijf verstuurd.

## Inzendingen beheren

De pagina `/admin/inzendingen` toont contactaanvragen en hun foto's, van nieuw naar oud. Alleen ingelogde Clerk-gebruikers met `{"role": "admin"}` in hun **public metadata** hebben toegang. Stel deze metadata in via het Clerk-dashboard; gewone gebruikers kunnen dit niet zelf aanpassen.

Elke inzending kan na bevestiging worden verwijderd. Inzendingen ouder dan 30 dagen worden rood gemarkeerd. De uploadlink wordt meteen ongeldig; daarna worden de contactgegevens en de geregistreerde foto's uit D1 en ImageKit verwijderd. Als het verwijderen wordt onderbroken, kan een beheerder dit opnieuw proberen; de uploadlink blijft dan ongeldig. ImageKit geeft aan dat verwijderde bestanden tijdelijk in de CDN-cache kunnen blijven staan; het verwijderen van een bestand wist die cache niet.

## Deployen

De applicatie is geschikt voor deployment op Vercel of een andere Next.js-host met ondersteuning voor server routes.

Configureer bij de deployment alle variabelen uit het voorbeeld en gebruik voor `APP_URL` het publieke domein, bijvoorbeeld:

```dotenv
APP_URL=https://carreinservices.be
```

Voer daarna minimaal het build- en lintproces uit:

```bash
npm run lint
npm run build
```

## Bijdragen

1. Maak een feature- of bugfixbranch.
2. Houd wijzigingen klein en gericht.
3. Controleer het resultaat lokaal met `npm run lint` en `npm run build`.
4. Open een pull request met een korte beschrijving en screenshots bij UI-wijzigingen.

## Licentie

Dit project is privé eigendom van Carrein Services. Zonder toestemming van de eigenaar mag de broncode niet worden hergebruikt of gedistribueerd.
