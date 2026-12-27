import type { EnrichedSpot } from "./types";

/** Valid values of the "confirmed by N spotters" threshold; 1 = off. */
export const MIN_SPOTTERS_OPTIONS = [1, 2, 3, 4, 5] as const;

/** Same ~0.5 kHz station bucket the Bandmap groups by. */
export function spotKey(call: string, freqKhz: number): string {
  return `${call.toUpperCase()}|${Math.round(freqKhz * 2)}`;
}

/** Distinct-spotter count per station bucket (`spotKey`). The same base spotter
 *  reporting twice counts once — validation needs independent ears. */
export function spotterCountMap(spots: EnrichedSpot[]): Map<string, number> {
  const sets = new Map<string, Set<string>>();
  for (const s of spots) {
    const k = spotKey(s.dx_call, s.freq_khz);
    let set = sets.get(k);
    if (!set) sets.set(k, (set = new Set()));
    set.add((s.spotter_base || s.spotter).toUpperCase());
  }
  const out = new Map<string, number>();
  for (const [k, set] of sets) out.set(k, set.size);
  return out;
}

/** Keep only spots whose station bucket was reported by >= `min` distinct
 *  spotters. `min <= 1` = off (returns the input untouched, no scan). */
export function filterConfirmed(spots: EnrichedSpot[], min: number): EnrichedSpot[] {
  if (min <= 1) return spots;
  const counts = spotterCountMap(spots);
  return spots.filter((s) => (counts.get(spotKey(s.dx_call, s.freq_khz)) ?? 0) >= min);
}

/** For alert rules, a report confirms another only if they are this close in
 *  time: the top-bar max age, or 15 min when that is off. Without a limit the
 *  history reloaded at startup would "confirm" today's spot. */
export function confirmWindowSec(maxAgeMin: number): number {
  return (maxAgeMin > 0 ? maxAgeMin : 15) * 60;
}

/** Lookup of the distinct spotters that reported a spot's station bucket within
 *  `windowSec` of it — its own spotter included, so the spot need not be in
 *  `spots` yet. */
export function spotterCounter(
  spots: EnrichedSpot[],
  windowSec: number,
): (spot: EnrichedSpot) => number {
  const byKey = new Map<string, EnrichedSpot[]>();
  for (const s of spots) {
    const k = spotKey(s.dx_call, s.freq_khz);
    const list = byKey.get(k);
    if (list) list.push(s);
    else byKey.set(k, [s]);
  }
  const by = (s: EnrichedSpot) => (s.spotter_base || s.spotter).toUpperCase();
  return (spot) => {
    const set = new Set<string>([by(spot)]);
    for (const s of byKey.get(spotKey(spot.dx_call, spot.freq_khz)) ?? []) {
      if (Math.abs(s.received_at - spot.received_at) <= windowSec) set.add(by(s));
    }
    return set.size;
  };
}
