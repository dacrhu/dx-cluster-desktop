import majorUrl from "@/assets/places-major.tsv?url";
import minorUrl from "@/assets/places-minor.tsv?url";

/** Populated places (GeoNames `cities1000`, CC BY 4.0), sorted by population
 *  descending. `major` = ≥ 15 000 inhabitants, `minor` = the rest (1 000+). */
export interface PlaceSet {
  name: string[];
  lon: Float32Array;
  lat: Float32Array;
  pop: Int32Array;
}

export const MAJOR_MIN_POP = 15000;

function parse(text: string): PlaceSet {
  const lines = text.split("\n").filter(Boolean);
  const n = lines.length;
  const out: PlaceSet = {
    name: new Array<string>(n),
    lon: new Float32Array(n),
    lat: new Float32Array(n),
    pop: new Int32Array(n),
  };
  for (let i = 0; i < n; i++) {
    const f = lines[i].split("\t");
    out.name[i] = f[0];
    out.lon[i] = Number(f[1]);
    out.lat[i] = Number(f[2]);
    out.pop[i] = Number(f[3]);
  }
  return out;
}

const cache = new Map<string, Promise<PlaceSet>>();
function load(url: string): Promise<PlaceSet> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => r.text())
      .then(parse);
    p.catch(() => cache.delete(url));
    cache.set(url, p);
  }
  return p;
}
export const loadMajorPlaces = () => load(majorUrl);
export const loadMinorPlaces = () => load(minorUrl);

/** Smallest population worth labelling at a given on-screen scale. */
export function minPopFor(pxPerDeg: number): number {
  if (pxPerDeg < 4) return 1_000_000;
  if (pxPerDeg < 8) return 300_000;
  if (pxPerDeg < 16) return 100_000;
  if (pxPerDeg < 40) return 30_000;
  if (pxPerDeg < 100) return 10_000;
  if (pxPerDeg < 250) return 3_000;
  return 0;
}

export interface PlaceMark {
  x: number;
  y: number;
  name: string;
  pop: number;
}

/**
 * Pick the places to draw: biggest first, inside the visible box, above the
 * zoom's population floor, dropping any whose label box would overlap one
 * already kept (`labelPx` = approx. px per character). Coordinates returned in
 * base (un-zoomed) units; `proj` projects lon/lat, `k`/`vx`/`vy` is the view.
 */
export function pickPlaces(
  sets: PlaceSet[],
  box: { x0: number; x1: number; y0: number; y1: number },
  minPop: number,
  proj: (ll: [number, number]) => [number, number] | null,
  view: { k: number; x: number; y: number },
  w: number,
  h: number,
  maxLabels = 260,
): PlaceMark[] {
  const kept: (PlaceMark & { l: number; r: number; t: number; b: number })[] = [];
  const FS = 11;
  const CH = 6.2;
  for (const set of sets) {
    for (let i = 0; i < set.pop.length && kept.length < maxLabels; i++) {
      if (set.pop[i] < minPop) break; // sorted descending
      const lon = set.lon[i];
      const lat = set.lat[i];
      if (lon < box.x0 || lon > box.x1 || lat < box.y0 || lat > box.y1) continue;
      const xy = proj([lon, lat]);
      if (!xy) continue;
      const sx = xy[0] * view.k + view.x;
      const sy = xy[1] * view.k + view.y;
      if (sx < 0 || sx > w || sy < 0 || sy > h) continue;
      const name = set.name[i];
      const l = sx - 3;
      const r = sx + 6 + name.length * CH;
      const t = sy - FS / 2;
      const b = sy + FS / 2;
      let clash = false;
      for (const o of kept) {
        if (l < o.r && r > o.l && t < o.b && b > o.t) {
          clash = true;
          break;
        }
      }
      if (!clash) kept.push({ x: xy[0], y: xy[1], name, pop: set.pop[i], l, r, t, b });
    }
  }
  return kept;
}
