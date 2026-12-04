import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Algemene factuurvoorwaarden",
};

export default function VoorwaardenPagina() {
  const titel = "mb-2 text-xl font-semibold text-white";
  const tekst = "leading-relaxed text-white/80";

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 md:py-20">
      <h1 className="mb-10 text-3xl font-bold md:text-4xl">
        Algemene <span className="text-[#087cff]">factuurvoorwaarden</span>
      </h1>

      <ol className="space-y-8">
                <li>
          <h2 className={titel}>1. Onze belofte</h2>
          <p className={tekst}>
            Wij doen ons uiterste best om elke klus zo goed mogelijk uit te voeren. Houd er rekening mee
            dat sommige vlekken of beschadigingen niet altijd volledig te verwijderen zijn, ook al gebruiken
            wij de beste technieken en producten.
          </p>
        </li>
        <li>
          <h2 className={titel}>2. Toepasselijkheid</h2>
          <p className={tekst}>
            Deze voorwaarden zijn van toepassing op alle offertes,
            overeenkomsten en facturen van Carrein Services. Door aanvaarding
            van de offerte, bestelling of factuur erkent de klant kennis te
            hebben genomen van deze voorwaarden en deze te aanvaarden.
          </p>
        </li>

        <li>
          <h2 className={titel}>3. Betalingstermijn</h2>
          <p className={tekst}>
            Tenzij anders vermeld op de factuur, is elke factuur betaalbaar
            binnen 14 kalenderdagen na factuurdatum op rekeningnummer
            [BE.. .... .... ....] met vermelding van het factuurnummer.
          </p>
        </li>

        <li>
          <h2 className={titel}>4. Laattijdige betaling</h2>
          <p className={tekst}>
            Bij niet-betaling op de vervaldag is van rechtswege en zonder
            voorafgaande ingebrekestelling een verwijlintrest verschuldigd
            conform de wet van 2 augustus 2002 betreffende de bestrijding van
            de betalingsachterstand bij handelstransacties (voor B2B) of de
            wettelijke intrest (voor consumenten), evenals een forfaitaire
            schadevergoeding wegens invorderingskosten (afgestemd op de
            geldende wettelijke plafonds voor B2C en redelijke/wettelijke regels
            voor B2B). Eventuele nog niet-vervallen facturen worden onmiddellijk
            opeisbaar.
          </p>
        </li>

        <li>
          <h2 className={titel}>5. Protest en klachten</h2>
          <p className={tekst}>
            Klachten over de geleverde goederen of diensten moeten binnen 8
            kalenderdagen na levering uitvoering schriftelijk en gemotiveerd
            worden gemeld. Een factuur dient binnen 8 kalenderdagen na
            factuurdatum aangetekend te worden geprotesteerd.
            Het indienen van een klacht schort de betalingsverplichting voor
            het niet-betwiste gedeelte niet op.
          </p>
        </li>

        <li>
          <h2 className={titel}>6. Eigendomsvoorbehoud</h2>
          <p className={tekst}>
            Geleverde goederen blijven eigendom van Carrein Services tot
            volledige betaling van de hoofdsom, intresten en eventuele kosten.
            Het risico gaat over op de klant op het moment van levering.
          </p>
        </li>

        <li>
          <h2 className={titel}>
            7. Bevoegde rechtbank en toepasselijk recht
          </h2>
          <p className={tekst}>
            Op deze overeenkomst is het Belgisch recht van toepassing. Bij
            betwistingen zijn uitsluitend de rechtbanken van het gerechtelijk
            arrondissement West-Vlaanderen, afdeling Kortrijk / Ieper
            bevoegd, onverminderd de dwingende bevoegdheidsregels voor
            consumenten.
          </p>
        </li>
      </ol>
    </main>
  );
}