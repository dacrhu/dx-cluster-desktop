import { useCluster } from "@/store/useCluster";
import { MIN_SPOTTERS_OPTIONS } from "@/lib/confirm";
import { patchSettings } from "@/lib/persist";
import { useT } from "@/i18n";

/** "Confirmed by ≥ N spotters" threshold — one shared store value, so the
 *  Filters panel and every quickbar (Spots / Bandmap / Map / Activity) show and
 *  set the same thing. 1 = off. */
export function MinSpottersSelect() {
  const tr = useT();
  const n = useCluster((s) => s.spotMinSpotters);
  const setN = useCluster((s) => s.setSpotMinSpotters);
  return (
    <label className="inline" title={tr("confirm.hint")}>
      <span className="seg-label">{tr("confirm.label")}</span>
      <select
        className="qf-select"
        value={n}
        onChange={(e) => {
          const v = Number(e.target.value);
          setN(v);
          void patchSettings({ spotMinSpotters: v });
        }}
      >
        {MIN_SPOTTERS_OPTIONS.map((v) => (
          <option key={v} value={v}>
            {v === 1 ? tr("confirm.off") : `≥ ${v}`}
          </option>
        ))}
      </select>
    </label>
  );
}
