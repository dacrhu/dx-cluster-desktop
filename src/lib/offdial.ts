import { OPTIONAL_MARKERS } from "./bands";
import { modeLabel } from "./mode";
import type { EnrichedSpot } from "./types";

/** Usual FT8 / FT4 dial frequencies (kHz): the Bandmap marker lists plus the
 *  LF / VHF / UHF ones and the 6 m intercontinental channel. */
const DIALS = {
  FT8: [...OPTIONAL_MARKERS.ft8, 136.13, 474.2, 40680, 50323, 70154, 144174, 432174],
  FT4: [...OPTIONAL_MARKERS.ft4, 5357, 144170],
};

/** A spot counts as "on the dial" within this of it. Above: the audio passband
 *  (some report the dial, some the RF). Below: some skimmers report their own
 *  receiver frequency, 3–4 kHz under the dial (3570 for 3573). */
const WINDOW_KHZ = 4;

/** FT8 / FT4 by the comment; `F/H` and `MSHV` (DXpedition shorthand) mean FT8. */
function ftKind(s: EnrichedSpot): keyof typeof DIALS | null {
  const label = modeLabel(s.mode, s.comment);
  if (label === "FT8" || label === "FT4") return label;
  return /\b(F\/H|MSHV)\b/i.test(s.comment) ? "FT8" : null;
}

/** True for an FT8 / FT4 spot away from every usual dial frequency. Microwave
 *  spots are never flagged (no settled convention there). */
export function isOffDial(s: EnrichedSpot): boolean {
  const kind = ftKind(s);
  if (!kind || s.freq_khz > 450_000) return false;
  return !DIALS[kind].some((d) => Math.abs(s.freq_khz - d) <= WINDOW_KHZ);
}
