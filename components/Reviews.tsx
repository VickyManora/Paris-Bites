import { links, reviews, reviewsSection as copy } from "@/lib/content";
import { Stars } from "./brand/Rating";
import { Reveal, RisingLines } from "./motion/Reveal";

/**
 * "Read our customer reviews" — the rating, the count, and one button to the
 * Google listing where the reviews actually live.
 *
 * It points at the reviews rather than quoting them: a quote pasted into the
 * page can go stale or be doubted, the listing cannot. The numbers come from
 * `reviews` in content.ts, the same source as the rating badge in Visit, and
 * the count is rounded DOWN to the nearest 50 ("250+"), so it never claims
 * more than the listing shows.
 */
export function Reviews() {
  const countFloor = `${Math.floor(reviews.count / 50) * 50}+`;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="grain relative isolate overflow-hidden bg-cream-100 py-20 sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(50% 46% at 50% 100%, rgba(249,227,232,0.7), transparent 70%)",
        }}
      />

      <div className="relative z-[1] mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="kicker mb-5">{copy.kicker}</p>
          <h2 id="reviews-heading" className="display text-[clamp(1.9rem,4.8vw,3.3rem)]">
            <RisingLines lines={copy.heading} delay={0} />
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-ink-500">{copy.body}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-3 sm:gap-5">
            <div className="flex flex-col items-center rounded-3xl border border-gold-500/20 bg-cream-50/80 px-4 py-6 shadow-[0_18px_40px_-28px_rgba(53,28,13,0.35)] sm:py-8">
              <dt className="sr-only">Google rating</dt>
              <dd className="display text-[clamp(2.2rem,6vw,3rem)] leading-none text-ink-900">
                {reviews.rating}
              </dd>
              <dd className="mt-3" aria-label={`${reviews.rating} out of ${reviews.outOf} stars`}>
                <Stars size={16} />
              </dd>
              <dd className="mt-3 text-xs text-ink-500 sm:text-sm">{copy.ratingLabel}</dd>
            </div>

            <div className="flex flex-col items-center rounded-3xl border border-gold-500/20 bg-blush-100/70 px-4 py-6 shadow-[0_18px_40px_-28px_rgba(53,28,13,0.35)] sm:py-8">
              <dt className="sr-only">Number of Google reviews</dt>
              <dd className="display text-[clamp(2.2rem,6vw,3rem)] leading-none text-ink-900">
                {countFloor}
              </dd>
              <dd className="mt-3 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold-600">
                {copy.countLabel}
              </dd>
              <dd className="mt-2 text-xs text-ink-500 sm:text-sm">{copy.countNote}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.18} className="mt-10 flex justify-center">
          <a
            href={links.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${copy.cta} (opens in a new tab)`}
            className="group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full bg-ink-900 py-2 pl-2 pr-7 text-sm font-medium text-cream-50 transition-all duration-500"
          >
            <span className="relative z-10 grid size-9 place-items-center rounded-full bg-cream-50">
              <GoogleG className="size-[18px]" />
            </span>
            <span className="relative z-10">{copy.cta}</span>
            <span className="absolute inset-0 -translate-y-full bg-gold-600 transition-transform duration-500 group-hover:translate-y-0" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Google's "G", small and set in a cream disc — enough to say where the
 * reviews are without turning the button into a Google ad.
 */
export function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}
