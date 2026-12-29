import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getInzendingen } from "./data";
import VerwijderKnop from "./verwijder-knop";

export const metadata: Metadata = {
  title: "Inzendingen",
  robots: { index: false, follow: false },
};

const datumFormatter = new Intl.DateTimeFormat("nl-BE", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Brussels",
});

export default function InzendingenPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-12">
      <h1 className="text-3xl font-bold">Inzendingen</h1>
      <p className="mt-2 text-sm text-white/70">Rood gemarkeerde inzendingen zijn ouder dan 30 dagen.</p>
      <Suspense fallback={<p className="mt-6">Inzendingen laden...</p>}>
        <Inzendingen />
      </Suspense>
    </main>
  );
}

async function Inzendingen() {
  const inzendingen = await getInzendingen();

  if (inzendingen.length === 0) {
    return <p className="mt-6 text-white/80">Er zijn nog geen inzendingen.</p>;
  }

  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="border-b border-white/20 text-white/70">
          <tr>
            <th scope="col" className="px-3 py-3">Datum</th>
            <th scope="col" className="px-3 py-3">Naam</th>
            <th scope="col" className="px-3 py-3">E-mailadres</th>
            <th scope="col" className="px-3 py-3">Foto&apos;s</th>
            <th scope="col" className="px-3 py-3">Acties</th>
          </tr>
        </thead>
        <tbody>
          {inzendingen.map((inzending) => (
            <tr
              key={inzending.id}
              className={`border-b border-white/10 ${inzending.ouder_dan_30_dagen === 1 ? "bg-red-900/50" : ""}`}
            >
              <td className="px-3 py-4">
                {datumFormatter.format(new Date(inzending.datum))}
                {inzending.ouder_dan_30_dagen === 1 && <span className="sr-only"> (ouder dan 30 dagen)</span>}
              </td>
              <td className="px-3 py-4">{inzending.naam}</td>
              <td className="px-3 py-4">{inzending.email}</td>
              <td className="px-3 py-4">{inzending.aantal_fotos}</td>
              <td className="px-3 py-4">
                <div className="flex flex-wrap items-start gap-3">
                  <Link
                    href={`/admin/inzendingen/${inzending.id}`}
                    className="rounded-md bg-[#0868ed] px-4 py-2 font-semibold text-white hover:bg-[#0758cb]"
                  >
                    Details bekijken
                  </Link>
                  <VerwijderKnop id={inzending.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}