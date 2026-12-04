import { Carousel } from "./Carousel";
import { ArrowIcon } from "./Icons";
import { Eyebrow } from "./Blocks";
import { Reveal } from "./Reveal";
import { getGoogleReviews, type GoogleReview } from "@/lib/google-reviews";
import { reviews as manualReviews } from "@/lib/content";
import { site } from "@/lib/site";

function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  const full = Math.round(rating);
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`} role="img">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
          <path
            d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.8l-5.1 2.7 1.1-5.7-4.3-4 5.8-.7L10 1.8z"
            fill={n <= full ? "#e0a526" : "#e8ddcb"}
          />
        </svg>
      ))}
    </span>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function ReviewCard({ r, fromGoogle }: { r: GoogleReview; fromGoogle: boolean }) {
  const initials = r.author
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-ink/10 bg-paper p-7">
      <div className="flex items-center justify-between">
        <Stars rating={r.rating} />
        {fromGoogle && <GoogleMark />}
      </div>
      <blockquote className="mt-5 flex-1">
        <p className="line-clamp-6 font-display text-lg leading-snug">“{r.text}”</p>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-semibold text-pine">
          {initials}
        </span>
        <span className="min-w-0 text-sm">
          {r.authorUrl ? (
            <a href={r.authorUrl} target="_blank" rel="noopener noreferrer nofollow" className="block truncate font-medium hover:text-pine">
              {r.author}
            </a>
          ) : (
            <span className="block truncate font-medium">{r.author}</span>
          )}
          <span className="text-muted">{r.when}</span>
        </span>
        {r.link && (
          <a
            href={r.link}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="ml-auto shrink-0 text-xs font-medium text-pine hover:underline"
          >
            Read on Google
          </a>
        )}
      </figcaption>
    </figure>
  );
}

/** Testimonials: live Google reviews when an API key is set, otherwise manual ones, otherwise a link. */
export async function GoogleReviews() {
  const live = await getGoogleReviews();
  const fromGoogle = !!live?.reviews.length;
  const items: GoogleReview[] = fromGoogle
    ? live!.reviews
    : manualReviews.map((m) => ({ author: m.name, rating: m.rating, text: m.text, when: m.area }));
  const reviewsUrl = live?.mapsUrl ?? site.googleReviewUrl;

  if (!items.length) {
    return (
      <Reveal className="flex flex-col items-start justify-between gap-8 rounded-[28px] border border-ink/10 bg-paper p-8 sm:p-12 md:flex-row md:items-center">
        <div className="max-w-xl">
          <Eyebrow>Reviews</Eyebrow>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
            Ask any family we&apos;ve looked after — or read what they wrote on Google.
          </h2>
        </div>
        <a
          href={reviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition hover:bg-pine"
        >
          Read Google reviews <ArrowIcon className="h-4 w-4" />
        </a>
      </Reveal>
    );
  }

  return (
    <>
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <Reveal className="max-w-2xl">
          <Eyebrow>From families we&apos;ve cared for</Eyebrow>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">In their own words.</h2>
        </Reveal>
        {fromGoogle && live?.rating && (
          <Reveal delay={0.1}>
            <a
              href={reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-paper px-5 py-4 transition hover:border-pine/40"
            >
              <GoogleMark />
              <span>
                <span className="flex items-center gap-2">
                  <span className="font-display text-2xl leading-none">{live.rating.toFixed(1)}</span>
                  <Stars rating={live.rating} />
                </span>
                <span className="mt-1 block text-sm text-muted">
                  {live.total} reviews on Google
                </span>
              </span>
            </a>
          </Reveal>
        )}
      </div>
      <div className="mt-12">
        <Carousel label="Reviews from families" slideClass="w-[86%] sm:w-[48%] lg:w-[32%]" autoplayMs={6500}>
          {items.map((r, i) => (
            <ReviewCard key={`${r.author}-${i}`} r={r} fromGoogle={fromGoogle} />
          ))}
        </Carousel>
      </div>
      {fromGoogle && (
        <p className="mt-6 text-xs text-muted">
          Reviews are shown live from Google and update automatically.{" "}
          <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-pine">
            See all reviews
          </a>
        </p>
      )}
    </>
  );
}
