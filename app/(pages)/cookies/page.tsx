import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookiebeleid",
  description: "Lees hoe Carrein Services cookies gebruikt.",
};

export default function Cookies() {
  const titel = "mb-3 text-xl font-semibold text-white";
  const tekst = "leading-relaxed text-white/80";

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 md:py-20">
      <h1 className="mb-4 text-3xl font-bold md:text-4xl">
        Cookie<span className="text-[#087cff]">beleid</span>
      </h1>

      <p className="mb-10 text-sm text-white/60">
        Laatst bijgewerkt: 4 december 2026
      </p>

      <div className="space-y-10">
        <section>
          <h2 className={titel}>Koekjes? Graag bij de koffie.</h2>
          <p className={tekst}>
            Wij vinden dat koekjes voor bij de koffie zijn, niet om mensen te
            volgen. We gebruiken geen advertentiecookies om je surfgedrag te
            volgen of een reclameprofiel op te bouwen.
          </p>
        </section>

        <section>
          <h2 className={titel}>Wat zijn cookies?</h2>
          <p className={tekst}>
            Cookies zijn kleine tekstbestanden die een website of dienst op je
            toestel kan opslaan. Ze kunnen bijvoorbeeld helpen om een website
            veilig te laten werken of om instellingen te onthouden.
          </p>
        </section>

        <section>
          <h2 className={titel}>Beveiliging met Cloudflare Turnstile</h2>
          <p className={tekst}>
            Ons contactformulier gebruikt Cloudflare Turnstile om spam en
            misbruik tegen te gaan. Cloudflare verwerkt hiervoor technische
            gegevens en kan, afhankelijk van de beveiligingsinstellingen,
            cookies gebruiken.
          </p>
          <p className={`${tekst} mt-4`}>
            Deze beveiliging helpt ons onderscheid te maken tussen bezoekers en
            geautomatiseerd misbruik. Ze is niet bedoeld om je een
            reclameprofiel te geven.
          </p>
          <p className={`${tekst} mt-4`}>
            Meer informatie vind je in de{" "}
            <a
              href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/"
              className="text-[#66adff] underline"
            >
              uitleg van Cloudflare over cookies
            </a>.
          </p>
        </section>

        <section>
          <h2 className={titel}>Cookies beheren</h2>
          <p className={tekst}>
            Je kunt cookies bekijken, verwijderen of blokkeren via de
            instellingen van je browser. Als je beveiligingscookies blokkeert,
            werkt het contactformulier mogelijk niet zoals verwacht.
          </p>
        </section>

        <section>
          <h2 className={titel}>Meer informatie</h2>
          <p className={tekst}>
            Lees in onze{" "}
            <Link href="/privacy" className="text-[#66adff] underline">
              privacyverklaring
            </Link>{" "}
            hoe we omgaan met de gegevens die je via het contactformulier en
            de foto-upload deelt.
          </p>
        </section>
      </div>
    </main>
  );
}