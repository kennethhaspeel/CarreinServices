import { Image } from "@imagekit/next";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getInzending } from "../data";

export const metadata: Metadata = {
  title: "Details inzending",
  robots: { index: false, follow: false },
};

export default function InzendingPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Link href="/admin/inzendingen" className="text-[#66adff] hover:underline">
        ← Terug naar inzendingen
      </Link>
      <h1 className="mt-6 text-3xl font-bold">Details inzending</h1>
      <Suspense fallback={<p className="mt-6">Details laden...</p>}>
        <Details params={params} />
      </Suspense>
    </main>
  );
}

async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) notFound();
  const inzending = await getInzending(Number(id));
  if (!inzending) notFound();

  const datum = new Intl.DateTimeFormat("nl-BE", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Brussels",
  }).format(new Date(inzending.datum));

  return (
    <div className="mt-6 space-y-8">
      <dl className="space-y-4">
        {[
          ["Datum", datum],
          ["Naam", inzending.naam],
          ["E-mailadres", inzending.email],
          ["Telefoonnummer", inzending.telefoonnummer],
          ["Woonplaats", inzending.locatie ?? "Niet opgegeven"],
          ["Bericht", inzending.bericht],
        ].map(([label, waarde]) => (
          <div key={label}>
            <dt className="font-semibold text-white/70">{label}</dt>
            <dd className="whitespace-pre-wrap">{waarde}</dd>
          </div>
        ))}
      </dl>
      <section>
        <h2 className="text-xl font-semibold">Foto&apos;s ({inzending.fotos.length})</h2>
        {inzending.fotos.length === 0 ? (
          <p className="mt-3 text-white/70">Geen foto&apos;s opgeladen.</p>
        ) : (
          <ul className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {inzending.fotos.map((foto, index) => (
              <li key={foto.id}>
                <a
                  href={foto.imagekit_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Foto ${index + 1} bekijken (opent in een nieuw tabblad)`}
                  className="block overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#66adff]"
                >
                  <Image
                    src={foto.imagekit_url}
                    urlEndpoint={new URL(foto.imagekit_url).origin}
                    alt={`Foto ${index + 1} van de inzending`}
                    width={320}
                    height={240}
                    sizes="(max-width: 640px) 50vw, 240px"
                    transformation={[{ format: "auto" }]}
                    className="aspect-[4/3] w-full object-cover transition hover:opacity-80"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
