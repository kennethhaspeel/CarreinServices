"use client";

import { useState } from "react";
import vragen from "./faq.json";

export default function FaqLijst() {
  const [zoekterm, setZoekterm] = useState("");

  const gefilterdeVragen = vragen.filter((item) =>
    item.vraag.toLocaleLowerCase("nl-BE").includes(
      zoekterm.trim().toLocaleLowerCase("nl-BE"),
    ),
  );

  return (
    <>
      <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">Veelgestelde vragen</h1>

        <label>
          <span className="sr-only">Zoek in veelgestelde vragen</span>
          <input
            type="search"
            value={zoekterm}
            onChange={(event) => setZoekterm(event.target.value)}
            placeholder="Zoek een vraag..."
            className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2 text-white placeholder:text-slate-400 sm:w-64"
          />
        </label>
      </div>

      {gefilterdeVragen.length === 0 && (
        <p className="py-4 text-slate-300">Geen vragen gevonden.</p>
      )}

      {gefilterdeVragen.map((item) => (
        <details
          key={item.vraag}
          className="group rounded-lg border border-slate-700 py-2"
          open
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold marker:content-none focus-visible:outline-2 focus-visible:outline-blue-500 [&::-webkit-details-marker]:hidden">
            {item.vraag}
          </summary>
          <p className="px-5 pb-5 leading-relaxed text-slate-300">
            {item.antwoord}
          </p>
        </details>
      ))}
    </>
  );
}