import { useMemo } from "react";
import { useCluster } from "@/store/useCluster";
import type { AlertRule } from "./alerts";
import { alertSpotterCount, spotKey, spotterCountMap } from "./confirm";
import { isOffDial } from "./offdial";
import type { EnrichedSpot } from "./types";

const NONE: EnrichedSpot[] = [];

/** Distinct-spotter count lookup for tinting rows of rules that need
 *  `minSpotters`. `null` (and no store.spots subscription at all) when no active
 *  rule asks for it, so hidden panels don't re-render on every spot flush for
 *  nothing. */
export function useAlertSpotterCounts(
  rules: AlertRule[],
): ((s: EnrichedSpot) => number | undefined) | null {
  const need = rules.some((r) => r.enabled && (r.minSpotters ?? 1) > 1);
  const spots = useCluster((s) => (need ? s.spots : NONE));
  return useMemo(() => {
    if (!need) return null;
    const counts = spotterCountMap(spots);
    return (s: EnrichedSpot) =>
      isOffDial(s) ? alertSpotterCount(spots, s) : counts.get(spotKey(s.dx_call, s.freq_khz));
  }, [need, spots]);
}
