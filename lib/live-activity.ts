/**
 * ─────────────────────────────────────────────────────────────
 *  THIS IS A SIMULATION. IT IS NOT SALES DATA.
 *
 *  This project has no backend: no API routes, no database, no
 *  order records. An order leaves the site as a WhatsApp deep
 *  link that the customer sends themselves, so a completed sale
 *  is never observed by this code and cannot be counted here.
 *
 *  The numbers below are therefore a presentation device, and the
 *  UI labels them as such (see `liveActivity.disclaimer` in
 *  content.ts). Nothing here may be described as bowls sold.
 *
 *  If an order system is added later, replace `activityAt()` with
 *  a fetch of real aggregates and delete the simulation entirely —
 *  the component reads one shape, so nothing else needs to change.
 * ─────────────────────────────────────────────────────────────
 */

import { openingHours } from "./content";

/** service window, local time: 7 PM – 11 PM, except the weekly day off */
export const SERVICE_OPEN_HOUR = openingHours.opens;
export const SERVICE_CLOSE_HOUR = openingHours.closes;

/** the cart's weekly day off (Monday) — no service at any hour */
export function isDayOff(now: Date): boolean {
  return openingHours.closedWeekdays.includes(now.getDay());
}

/**
 * True when the next opening is the far side of a day off — all of Monday,
 * and Sunday night after close. "Back tomorrow" would be wrong then, so the
 * UI names the day instead.
 */
export function reopensAfterDayOff(now: Date): boolean {
  if (isDayOff(now)) return true;
  if (phaseAt(now) !== "closed") return false;
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return isDayOff(tomorrow);
}

/** where the simulated counters stood on the launch day */
const LAUNCH = Date.UTC(2026, 8, 1); // 1 Sep 2026
const BASE_BOWLS = 2500;
const BASE_WAFFLES = 56;

export type ServicePhase = "before" | "open" | "closed";

export type Activity = {
  phase: ServicePhase;
  bowls: number;
  waffles: number;
  /** always true while this module is the data source */
  simulated: true;
};

/**
 * Deterministic 0–1 from an integer. The same day always yields the
 * same value, which is what keeps a day's figures identical across
 * refreshes, browser tabs and devices — no storage required, and
 * nothing to drift out of sync.
 */
function seeded(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/** whole days since launch, floored at 0 */
function dayIndex(now: Date): number {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((today - LAUNCH) / 86_400_000));
}

/**
 * The day's opening totals: each past service day added a stable
 * +10–15 bowls and +2–3 waffles. Accumulated rather than averaged so
 * a given date always produces exactly one answer.
 */
function baselineFor(day: number): { bowls: number; waffles: number } {
  let bowls = BASE_BOWLS;
  let waffles = BASE_WAFFLES;
  // guard: a clock set far in the future must not spin here
  for (let d = 0; d < Math.min(day, 4000); d++) {
    bowls += 10 + Math.floor(seeded(d * 2 + 1) * 6); // +10..15
    waffles += 2 + Math.floor(seeded(d * 2 + 2) * 2); // +2..3
  }
  return { bowls, waffles };
}

/**
 * The next moment the cart opens: tonight at 7 PM if that is still ahead,
 * otherwise 7 PM tomorrow. Built from the local date so it follows the
 * viewer's own clock and survives a day boundary — at 11:30 PM the answer
 * is tomorrow evening, not a negative countdown to a time that has passed.
 */
export function nextOpening(now: Date): Date {
  const open = new Date(now);
  open.setHours(SERVICE_OPEN_HOUR, 0, 0, 0);
  if (now >= open) open.setDate(open.getDate() + 1);
  // skip the day off; bounded so a misconfigured week cannot spin forever
  for (let i = 0; i < 7 && isDayOff(open); i++) open.setDate(open.getDate() + 1);
  return open;
}

/**
 * Time left until the cart opens, already split for display. `total` is
 * milliseconds, and is 0 while service is running — the caller shows the
 * live status then, not a countdown.
 */
export function timeUntilOpen(now: Date): {
  total: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  if (phaseAt(now) === "open") return { total: 0, hours: 0, minutes: 0, seconds: 0 };

  const total = Math.max(0, nextOpening(now).getTime() - now.getTime());
  const seconds = Math.floor(total / 1000);

  return {
    total,
    hours: Math.floor(seconds / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

/** "2h 14m 09s", or "14m 09s" once the hours run out */
export function formatCountdown({
  hours,
  minutes,
  seconds,
}: {
  hours: number;
  minutes: number;
  seconds: number;
}): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return hours > 0
    ? `${hours}h ${pad(minutes)}m ${pad(seconds)}s`
    : `${minutes}m ${pad(seconds)}s`;
}

export function phaseAt(now: Date): ServicePhase {
  if (isDayOff(now)) return "closed";
  const h = now.getHours();
  if (h < SERVICE_OPEN_HOUR) return "before";
  if (h >= SERVICE_CLOSE_HOUR) return "closed";
  return "open";
}

/**
 * Counters for a given moment.
 *
 * Before service the day's opening totals show, unchanged. During
 * service they creep up with elapsed time — a handful of bowls across
 * four hours, so a 45s poll sees an increment only now and then rather
 * than a number racing upward. After close they hold at the day's
 * final figure and never move again.
 */
export function activityAt(now: Date): Activity {
  const day = dayIndex(now);
  const { bowls, waffles } = baselineFor(day);
  const phase = phaseAt(now);

  // how much this service day will add in total, stable for the day
  const bowlsToday = 6 + Math.floor(seeded(day * 7 + 3) * 5); // 6..10
  const wafflesToday = 2 + Math.floor(seeded(day * 7 + 4) * 2); // 2..3

  // nothing is served on the day off, so the day adds nothing
  if (phase === "before" || isDayOff(now)) return { phase, bowls, waffles, simulated: true };
  if (phase === "closed") {
    return { phase, bowls: bowls + bowlsToday, waffles: waffles + wafflesToday, simulated: true };
  }

  const minutes =
    (now.getHours() - SERVICE_OPEN_HOUR) * 60 + now.getMinutes();
  const progress = Math.min(1, minutes / ((SERVICE_CLOSE_HOUR - SERVICE_OPEN_HOUR) * 60));

  return {
    phase,
    bowls: bowls + Math.floor(bowlsToday * progress),
    waffles: waffles + Math.floor(wafflesToday * progress),
    simulated: true,
  };
}
