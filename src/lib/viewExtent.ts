import type { GeoProjection } from "d3-geo";

export interface ViewGeometry {
  /** visible lon/lat box (degrees) */
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  /** on-screen pixels per degree at the viewport centre */
  pxLon: number;
  pxLat: number;
}

/**
 * Visible lon/lat extent + on-screen scale for the map's pan/zoom view
 * (`view` = the `<g>` transform: screen = base·k + (x, y)). Sampled coarsely by
 * inverting the projection over the viewport; a view that can see a pole or
 * spans most of the globe (azimuthal) reports every longitude.
 */
export function viewGeometry(
  projection: GeoProjection,
  view: { k: number; x: number; y: number },
  w: number,
  h: number,
): ViewGeometry | null {
  const invert = projection.invert;
  if (!invert) return null;
  const toBase = (sx: number, sy: number): [number, number] => [
    (sx - view.x) / view.k,
    (sy - view.y) / view.k,
  ];
  const proj = (ll: [number, number]): [number, number] | null => {
    try {
      const xy = projection(ll);
      return xy && Number.isFinite(xy[0]) && Number.isFinite(xy[1]) ? [xy[0], xy[1]] : null;
    } catch {
      return null;
    }
  };
  let minLon = 180,
    maxLon = -180,
    minLat = 90,
    maxLat = -90,
    seen = 0;
  for (let i = 0; i <= 6; i++) {
    for (let j = 0; j <= 6; j++) {
      const ll = invert(toBase((w * i) / 6, (h * j) / 6));
      if (!ll || !Number.isFinite(ll[0]) || !Number.isFinite(ll[1])) continue;
      if (Math.abs(ll[1]) > 90) continue;
      seen++;
      minLon = Math.min(minLon, ll[0]);
      maxLon = Math.max(maxLon, ll[0]);
      minLat = Math.min(minLat, ll[1]);
      maxLat = Math.max(maxLat, ll[1]);
    }
  }
  if (!seen) return null;
  if (maxLon - minLon > 300 || maxLat > 88 || minLat < -88) {
    minLon = -180;
    maxLon = 180;
  }
  const x0 = Math.max(-180, minLon),
    x1 = Math.min(180, maxLon),
    y0 = Math.max(-90, minLat),
    y1 = Math.min(90, maxLat);
  if (x1 - x0 < 1e-6 || y1 - y0 < 1e-6) return null;

  const c = invert(toBase(w / 2, h / 2));
  let pxLon = 2.5 * view.k,
    pxLat = 2.5 * view.k;
  if (c && Number.isFinite(c[0]) && Number.isFinite(c[1])) {
    const p0 = proj([c[0], c[1]]);
    const pLon = proj([c[0] + 0.5, c[1]]);
    const pLat = proj([c[0], Math.max(-89.5, Math.min(89.5, c[1] + 0.5))]);
    if (p0 && pLon) pxLon = Math.hypot(pLon[0] - p0[0], pLon[1] - p0[1]) * 2 * view.k;
    if (p0 && pLat) pxLat = Math.hypot(pLat[0] - p0[0], pLat[1] - p0[1]) * 2 * view.k;
  }
  return { x0, x1, y0, y1, pxLon, pxLat };
}
