import { cacheLife } from "next/cache";

/**
 * Live Google reviews via the Places API (New).
 *
 * Set in the hosting environment (e.g. Vercel → Settings → Environment Variables):
 *   GOOGLE_PLACES_API_KEY  – a key with "Places API (New)" enabled (restrict it to that API)
 *   GOOGLE_PLACE_ID        – optional; found once automatically from the business name if empty
 *
 * The result is cached and refreshed in the background every 6 hours, so a new review
 * appears (and a deleted one disappears) within a few hours, while the API is called only
 * ~4 times a day. Google returns at most 5 reviews, picked by Google.
 * Without a key the site simply shows the "Read our reviews on Google" block.
 */

export type GoogleReview = {
  author: string;
  authorUrl?: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  when: string;
  link?: string;
};

export type GoogleReviewData = {
  rating?: number;
  total?: number;
  mapsUrl?: string;
  reviews: GoogleReview[];
};

const API = "https://places.googleapis.com/v1";
/** only show reviews at or above this rating as testimonials (the overall rating is always shown as-is) */
const MIN_RATING = 4;
const SEARCH_QUERY = "24×7 Health care services, Dinesh Nagar, Mukundapur, Kolkata 700099";

type PlacesReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  googleMapsUri?: string;
};

async function findPlaceId(key: string): Promise<string | null> {
  "use cache";
  cacheLife("weeks");
  const res = await fetch(`${API}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id",
    },
    body: JSON.stringify({ textQuery: SEARCH_QUERY, regionCode: "IN" }),
  });
  if (!res.ok) throw new Error(`Places text search failed: ${res.status}`);
  const data = (await res.json()) as { places?: { id: string }[] };
  return data.places?.[0]?.id ?? null;
}

export async function getGoogleReviews(): Promise<GoogleReviewData | null> {
  "use cache";
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    cacheLife("hours");
    return null;
  }
  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    if (!placeId) throw new Error("Place not found");

    const res = await fetch(`${API}/places/${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
    });
    if (!res.ok) throw new Error(`Place details failed: ${res.status}`);
    const place = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: PlacesReview[];
    };

    cacheLife({ stale: 300, revalidate: 6 * 3600, expire: 7 * 86400 });
    return {
      rating: place.rating,
      total: place.userRatingCount,
      mapsUrl: place.googleMapsUri,
      reviews: (place.reviews ?? [])
        .map((r) => ({
          author: r.authorAttribution?.displayName ?? "Google user",
          authorUrl: r.authorAttribution?.uri,
          authorPhoto: r.authorAttribution?.photoUri,
          rating: r.rating ?? 0,
          text: (r.text?.text ?? r.originalText?.text ?? "").trim(),
          when: r.relativePublishTimeDescription ?? "",
          link: r.googleMapsUri,
        }))
        .filter((r) => r.text && r.rating >= MIN_RATING),
    };
  } catch (err) {
    console.error("[google-reviews]", err);
    // retry sooner after a failure
    cacheLife({ stale: 300, revalidate: 600, expire: 3600 });
    return null;
  }
}
