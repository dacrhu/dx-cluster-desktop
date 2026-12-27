import { isOffDial, OFF_DIAL_WINDOW_KHZ } from "./offdial";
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
 *  in `spots` yet) that reported `call` within ~0.5 kHz of `freqKhz`, or within
 *  `windowKhz` when given. */
export function spotterCountFor(
  spots: EnrichedSpot[],
  call: string,
  freqKhz: number,
  spotter: string,
  windowKhz?: number,
): number {
  const key = spotKey(call, freqKhz);
  const set = new Set<string>([spotter.toUpperCase()]);
  const dx = call.toUpperCase();
  for (const s of spots) {
    const near =
      windowKhz === undefined
        ? spotKey(s.dx_call, s.freq_khz) === key
        : s.dx_call.toUpperCase() === dx && Math.abs(s.freq_khz - freqKhz) <= windowKhz;
    if (near) set.add((s.spotter_base || s.spotter).toUpperCase());
  }
  return set.size;
}

/** `spotterCountFor` for an alert rule's "confirmed by N": off-dial FT8/FT4
 *  reports scatter over the audio passband, so they get a wider window. */
export function alertSpotterCount(spots: EnrichedSpot[], s: EnrichedSpot): number {
  return spotterCountFor(
    spots,
    s.dx_call,
    s.freq_khz,
    s.spotter_base || s.spotter,
    isOffDial(s) ? OFF_DIAL_WINDOW_KHZ : undefined,
  );
}
