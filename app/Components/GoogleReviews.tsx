import Image from "next/image";
import "server-only";
import { z } from "zod";

const reviewsSchema = z.object({
  rating: z.number().optional(),
  userRatingCount: z.number().optional(),
  googleMapsLinks: z
    .object({
      reviewsUri: z.url().optional(),
    })
    .optional(),
  reviews: z
    .array(
      z.object({
        rating: z.number(),
        text: z.object({ text: z.string() }).optional(),
        authorAttribution: z.object({
          displayName: z.string(),
          uri: z.url().optional(),
          photoUri: z.url().optional(),
        }),
      }),
    )
    .optional(),
});
function Sterren({ score }: { score: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${score} op 5 sterren`}>
      {[0, 1, 2, 3, 4].map((ster) => {
        const percentage = Math.max(0, Math.min(1, score - ster)) * 100;

        return (
          <span key={ster} className="relative text-xl leading-none">
            <span className="text-slate-600" aria-hidden="true">
              ★
            </span>
            <span
              className="absolute inset-y-0 left-0 overflow-hidden text-amber-400"
              style={{ width: `${percentage}%` }}
              aria-hidden="true"
            >
              ★
            </span>
          </span>
        );
      })}
    </span>
  );
}
export default async function GoogleReviews() {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const placeId = process.env.GOOGLE_MAPS_PLACE_ID;

  if (!apiKey || !placeId) {
    throw new Error("Google Places-configuratie ontbreekt");
  }

  const response = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=nl`,
    {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsLinks",
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    console.error("Google Places-aanvraag mislukt:", response.status);
    throw new Error("Google reviews ophalen mislukt");
  }
 
  const data = reviewsSchema.parse(await response.json());


  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold text-white">Wat klanten zeggen</h2>

      {data.rating != null && data.googleMapsLinks?.reviewsUri && (
        <div className="mt-4">
          <a
            href={data.googleMapsLinks.reviewsUri}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Bekijk alle Google reviews: ${data.rating} op 5 sterren`}
            className="inline-flex flex-wrap items-center gap-3 hover:opacity-80"
          >
            <Image
              src="/GoogleDark.png"
              alt=""
              className="h-9 w-9"
              width={36}
              height={36}
            />
            <span className="text-2xl font-bold text-white">{data.rating}</span>
            <Sterren score={data.rating} />
            {data.userRatingCount != null && (
              <span className="text-slate-300">
                ({data.userRatingCount} beoordelingen)
              </span>
            )}
          </a>
        </div>
      )}
    </section>
  );
}
