import { useMemo } from "react";
import { useCluster } from "@/store/useCluster";
import type { AlertRule } from "./alerts";
import { confirmWindowSec, spotterCounter } from "./confirm";
import type { EnrichedSpot } from "./types";

const NONE: EnrichedSpot[] = [];

/** Distinct-spotter counts for tinting rows of rules that need `minSpotters`.
 *  `null` (and no store.spots subscription at all) when no active rule asks for
 *  it, so hidden panels don't re-render on every spot flush for nothing. */
export function useAlertSpotterCounts(rules: AlertRule[]): ((spot: EnrichedSpot) => number) | null {
  const need = rules.some((r) => r.enabled && (r.minSpotters ?? 1) > 1);
  const spots = useCluster((s) => (need ? s.spots : NONE));
  const maxAgeMin = useCluster((s) => s.spotMaxAgeMin);
  return useMemo(
    () => (need ? spotterCounter(spots, confirmWindowSec(maxAgeMin)) : null),
    [need, spots, maxAgeMin],
  );
}
