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

/** Distinct spotters (incl. `spotter` itself — the spot being checked may not be
 *  in `spots` yet) that reported `call` within ~0.5 kHz of `freqKhz`. */
export function spotterCountFor(
  spots: EnrichedSpot[],
  call: string,
  freqKhz: number,
  spotter: string,
): number {
  const key = spotKey(call, freqKhz);
  const set = new Set<string>([spotter.toUpperCase()]);
  for (const s of spots) {
    if (spotKey(s.dx_call, s.freq_khz) === key)
      set.add((s.spotter_base || s.spotter).toUpperCase());
  }
  return set.size;
}
