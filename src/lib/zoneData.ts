import cqUrl from "@/assets/zones-cq.json?url";
import ituUrl from "@/assets/zones-itu.json?url";
import tzUrl from "@/assets/zones-tz.json?url";

/** One zone: `n` = zone number (CQ / ITU) or UTC offset in hours (time zones),
 *  `l` = `[lon, lat]` label anchor. Geometry is always a MultiPolygon. */
export interface ZoneFeature {
  type: "Feature";
  properties: { n: number; l: [number, number] };
  geometry: { type: "MultiPolygon"; coordinates: number[][][][] };
}
export interface ZoneSet {
  features: ZoneFeature[];
  /** every ring as a line (no winding / fill semantics) for stroking */
  lines: { type: "MultiLineString"; coordinates: number[][][] };
}

const cache = new Map<string, Promise<ZoneSet>>();

function load(url: string): Promise<ZoneSet> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => r.json())
      .then((fc: { features: ZoneFeature[] }) => ({
        features: fc.features,
        lines: {
          type: "MultiLineString" as const,
          coordinates: fc.features.flatMap((f) => f.geometry.coordinates.flatMap((poly) => poly)),
        },
      }));
    p.catch(() => cache.delete(url)); // allow a retry after a failure
    cache.set(url, p);
  }
  return p;
}

export const loadCqZones = () => load(cqUrl);
export const loadItuZones = () => load(ituUrl);
export const loadTimezones = () => load(tzUrl);
