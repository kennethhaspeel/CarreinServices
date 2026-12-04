import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacyverklaring",
  description: "Lees hoe Carrein Services met je persoonsgegevens omgaat.",
};

export default function PrivacyPagina() {
  const titel = "mb-3 text-xl font-semibold text-white";
  const tekst = "leading-relaxed text-white/80";

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 md:py-20">
      <h1 className="mb-4 text-3xl font-bold md:text-4xl">
        Privacy<span className="text-[#087cff]">verklaring</span>
      </h1>

      <p className="mb-10 text-sm text-white/60">
        Laatst bijgewerkt: 4 december 2026
      </p>

      <div className="space-y-10">
        <section>
          <h2 className={titel}>Wie verwerkt je gegevens?</h2>
          <p className={tekst}>
            Carrein Services is verantwoordelijk voor de verwerking van
            persoonsgegevens via deze website.
          </p>
          <ul className="mt-4 space-y-1 text-white/80">
            <li>Juridische naam: Kenneth Carrein</li>
            <li>Ondernemingsnummer: BE0893075436</li>
          </ul>
        </section>

        <section>
          <h2 className={titel}>Welke gegevens verwerken we?</h2>
          <p className={tekst}>
            Wanneer je het contactformulier invult, verwerken we je naam,
            e-mailadres, telefoonnummer en de inhoud van je bericht. Als je
            foto&apos;s oplaadt, verwerken we ook die foto&apos;s en de
            technische gegevens die nodig zijn om ze aan je aanvraag te
            koppelen.
          </p>
        </section>

        <section>
          <h2 className={titel}>Waarvoor gebruiken we je gegevens?</h2>
          <p className={tekst}>
            We gebruiken je gegevens om je vraag te beantwoorden, je aanvraag
            te beoordelen, je een offerte te bezorgen en, als je daarmee
            verdergaat, onze diensten uit te voeren. Foto&apos;s helpen ons om
            je aanvraag beter in te schatten.
          </p>
          <p className={`${tekst} mt-4`}>
            De verwerking van gegevens die je zelf verstrekt om een aanvraag te
            behandelen, is nodig om op je verzoek stappen te zetten vóór een
            eventuele overeenkomst. Voor beveiliging en het voorkomen van
            misbruik baseren we ons op ons gerechtvaardigd belang.
          </p>
          <p className={`${tekst} mt-4`}>
            We gebruiken je contactgegevens niet voor nieuwsbrieven of andere
            reclame, tenzij je daarvoor afzonderlijk toestemming geeft.
          </p>
        </section>

        <section>
          <h2 className={titel}>Hoe lang bewaren we je gegevens?</h2>
          <p className={tekst}>
            We verwijderen de gegevens van je aanvraag uit onze operationele
            database uiterlijk 30 dagen na het laatste inhoudelijke contact
            over die aanvraag. Dat kan bijvoorbeeld je laatste antwoord zijn,
            of ons laatste bericht over de offerte of uitvoering.
          </p>
          <p className={`${tekst} mt-4`}>
            Foto&apos;s die bij de aanvraag horen, verwijderen we volgens
            dezelfde termijn. Back-ups kunnen tijdelijk gegevens
            bevatten volgens de bewaartermijnen van de betreffende dienstverlener.
          </p>
          <p className={`${tekst} mt-4`}>
            Als gegevens langer moeten worden bijgehouden om aan een wettelijke
            verplichting te voldoen of een juridische aanspraak te behandelen,
            bewaren we alleen de gegevens die daarvoor nodig zijn en zolang dat
            noodzakelijk is.
          </p>
        </section>

        <section>
          <h2 className={titel}>Wat zijn je rechten?</h2>
          <p className={tekst}>
            Je kunt, binnen de voorwaarden van de privacywetgeving, vragen om
            inzage, correctie of verwijdering van je persoonsgegevens. Je kunt
            ook vragen om beperking van de verwerking of bezwaar maken wanneer
            we ons baseren op gerechtvaardigd belang. Waar het van toepassing
            is, kun je gegevens laten overdragen.
          </p>
          <p className={`${tekst} mt-4`}>
            We kunnen je vragen je
            identiteit te bevestigen voordat we het verzoek uitvoeren.
          </p>
          <p className={`${tekst} mt-4`}>
            Je hebt ook het recht een klacht in te dienen bij de Belgische{" "}
            <a
              href="https://www.gegevensbeschermingsautoriteit.be/"
              className="text-[#66adff] underline"
            >
              Gegevensbeschermingsautoriteit
            </a>.
          </p>
        </section>

        <section>
          <h2 className={titel}>Wijzigingen</h2>
          <p className={tekst}>
            We kunnen deze privacyverklaring aanpassen wanneer onze website,
            werkwijze of wettelijke verplichtingen veranderen. De meest recente
            versie staat op deze pagina.
          </p>
        </section>
      </div>
    </main>
  );
}