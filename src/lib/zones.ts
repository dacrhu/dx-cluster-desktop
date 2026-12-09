import { geoArea } from "d3-geo";
import type { LonLat } from "@/lib/grid";

/**
 * Pure helpers for the map's "zones & grid" reference overlays (CQ / ITU zones,
 * ITU regions, Maidenhead grid, time zones). The zone polygons themselves are
 * bundled GeoJSON (`src/assets/zones-*.json`); everything here is geometry.
 */

// ── Maidenhead grid ────────────────────────────────────────────────────────

/** One level of the Maidenhead hierarchy: cell size in degrees. */
export interface GridLevel {
  /** locator characters shown for a cell of this level (2 / 4 / 6) */
  chars: 2 | 4 | 6;
  dLon: number;
  dLat: number;
}
export const GRID_LEVELS: GridLevel[] = [
  { chars: 2, dLon: 20, dLat: 10 }, // field
  { chars: 4, dLon: 2, dLat: 1 }, // square
  { chars: 6, dLon: 2 / 24, dLat: 1 / 24 }, // subsquare (5' × 2.5')
];

/** Locator (2/4/6 chars) of the cell containing `[lon, lat]`. */
export function lonLatToLocator(lon: number, lat: number, chars: 2 | 4 | 6): string {
  const x = Math.min(359.999999, Math.max(0, lon + 180));
  const y = Math.min(179.999999, Math.max(0, lat + 90));
  let s =
    String.fromCharCode(65 + Math.floor(x / 20)) + String.fromCharCode(65 + Math.floor(y / 10));
  if (chars >= 4) {
    s += Math.floor((x % 20) / 2).toString() + Math.floor(y % 10).toString();
  }
  if (chars >= 6) {
    s +=
      String.fromCharCode(97 + Math.floor(((x % 2) / 2) * 24)) +
      String.fromCharCode(97 + Math.floor((y % 1) * 24));
  }
  return s;
}

/**
 * Which grid levels to draw at a given on-screen cell size. `pxPerDegLon` /
 * `pxPerDegLat` = current screen pixels per degree. A level draws its lines once
 * cells are ≥ `lineMin` px, and its labels once they are ≥ `labelMin` px wide.
 */
/** `full` = the whole locator fits, `suffix` = only the subsquare's last two
 *  letters fit (the enclosing square's label supplies the rest). */
export type GridLabelMode = "full" | "suffix" | null;
export function gridPlan(
  pxPerDegLon: number,
  pxPerDegLat: number,
): { level: GridLevel; labels: GridLabelMode }[] {
  const out: { level: GridLevel; labels: GridLabelMode }[] = [];
  for (const level of GRID_LEVELS) {
    const w = level.dLon * pxPerDegLon;
    const h = level.dLat * pxPerDegLat;
    if (level.chars === 2 || (w >= 8 && h >= 5)) {
      const need = level.chars * (level.chars === 6 ? 6 : 7) + 4; // px per glyph at its font
      let labels: GridLabelMode = null;
      if (w >= need && h >= (level.chars === 6 ? 12 : 14)) labels = "full";
      else if (level.chars === 6 && w >= 24 && h >= 10) labels = "suffix"; // just the `pm` of `JN97pm`
      out.push({ level, labels });
    }
  }
  return out;
}

// ── ITU regions ────────────────────────────────────────────────────────────

/**
 * ITU Radio Regulations Art. 5 region boundaries as great-circle polygons
 * (`[lon, lat]`): line A (40°E → 40°N → 60°E 30°N → 60°E south), line B
 * (10°W → 72°N → 50°W 40°N → 20°W 10°S → 20°W south) and line C (the
 * Bering Strait / 170°W line). Simplified at the Pacific end.
 */
export const REGION_POLYGONS: { region: 1 | 2 | 3; ring: LonLat[] }[] = [
  {
    region: 3,
    ring: [
      [40, 90],
      [40, 40],
      [60, 30],
      [60, -90],
      [-170, -90],
      [-170, 10],
      [-165.5, 50],
      [-169, 65.5],
      [-170, 90],
    ],
  },
  {
    region: 2,
    ring: [
      [-170, 90],
      [-169, 65.5],
      [-165.5, 50],
      [-170, 10],
      [-170, -90],
      [-20, -90],
      [-20, -10],
      [-50, 40],
      [-10, 72],
      [-10, 90],
    ],
  },
  {
    region: 1,
    ring: [
      [-10, 90],
      [-10, 72],
      [-50, 40],
      [-20, -10],
      [-20, -90],
      [60, -90],
      [60, 30],
      [40, 40],
      [40, 90],
    ],
  },
];

/** Countries the ITU assigns to a region wholesale, where the line geometry
 *  alone would cut them (ISO 3166-1 numeric, as in the bundled world map). */
export const REGION_COUNTRY_OVERRIDES: Record<1 | 2 | 3, string[]> = {
  1: [
    "643", // Russia
    "398", // Kazakhstan
    "496", // Mongolia
    "860", // Uzbekistan
    "417", // Kyrgyzstan
    "762", // Tajikistan
    "795", // Turkmenistan
    "268", // Georgia
    "051", // Armenia
    "031", // Azerbaijan
    "792", // Turkey
    "804", // Ukraine
    "368", // Iraq
    "760", // Syria
    "400", // Jordan
    "352", // Iceland
  ],
  2: ["304"], // Greenland
  3: ["364"], // Iran
};

/** Ring ordered so d3 (clockwise-exterior) reads it as the small side. */
export function smallSideRing(ring: LonLat[]): LonLat[] {
  const closed = [...ring, ring[0]];
  const area = geoArea({ type: "Polygon", coordinates: [closed] });
  return area > 2 * Math.PI ? [...closed].reverse() : closed;
}

export const REGION_LABEL_POS: Record<1 | 2 | 3, LonLat> = {
  1: [18, 14],
  2: [-92, 18],
  3: [112, 20],
};

// ── Time zones ─────────────────────────────────────────────────────────────

/** `5.5` → `UTC+5:30`, `-9.5` → `UTC-9:30`, `0` → `UTC`. */
export function utcLabel(offsetHours: number): string {
  if (offsetHours === 0) return "UTC";
  const sign = offsetHours < 0 ? "-" : "+";
  const abs = Math.abs(offsetHours);
  const h = Math.floor(abs);
  const m = Math.round((abs - h) * 60);
  return `UTC${sign}${h}${m ? ":" + String(m).padStart(2, "0") : ""}`;
}

// ── label de-cluttering ────────────────────────────────────────────────────

/** Greedy: keep an item only if no already-kept one is within `minDist` (same
 *  units as the item coordinates). */
export function declutter<T extends { x: number; y: number }>(items: T[], minDist: number): T[] {
  const kept: T[] = [];
  const d2 = minDist * minDist;
  for (const it of items) {
    if (kept.every((k) => (k.x - it.x) ** 2 + (k.y - it.y) ** 2 >= d2)) kept.push(it);
  }
  return kept;
}
