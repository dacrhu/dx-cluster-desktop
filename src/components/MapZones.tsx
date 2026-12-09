import { memo, useEffect, useMemo, useState } from "react";
import { geoGraticule, geoPath, type GeoProjection } from "d3-geo";
import { useCluster } from "@/store/useCluster";
import { useT } from "@/i18n";
import {
  declutter,
  gridPlan,
  lonLatToLocator,
  REGION_COUNTRY_OVERRIDES,
  REGION_LABEL_POS,
  REGION_POLYGONS,
  smallSideRing,
  utcLabel,
} from "@/lib/zones";
import { viewGeometry } from "@/lib/viewExtent";
import { loadCqZones, loadItuZones, loadTimezones, type ZoneSet } from "@/lib/zoneData";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GeoAny = any;

interface View {
  k: number;
  x: number;
  y: number;
}

/** Lazy-load a zone data set the first time its layer is switched on. */
function useZoneSet(on: boolean, loader: () => Promise<ZoneSet>): ZoneSet | null {
  const [set, setSet] = useState<ZoneSet | null>(null);
  useEffect(() => {
    if (!on || set) return;
    let cancelled = false;
    loader()
      .then((s) => !cancelled && setSet(s))
      .catch((e) => console.warn("zone data failed to load", e));
    return () => {
      cancelled = true;
    };
  }, [on, set, loader]);
  return set;
}

/** The map's zone / grid reference overlays. Rendered inside the map's pan/zoom
 *  `<g>`, so everything is in base (un-zoomed) screen coordinates. */
export const MapZones = memo(function MapZones({
  projection,
  view,
  w,
  h,
  countries,
}: {
  projection: GeoProjection;
  view: View;
  w: number;
  h: number;
  /** world countries FeatureCollection (for the ITU-region country overrides) */
  countries: GeoAny | null;
}) {
  const tr = useT();
  const cqOn = useCluster((s) => s.mapCqZones);
  const ituOn = useCluster((s) => s.mapItuZones);
  const regionsOn = useCluster((s) => s.mapItuRegions);
  const gridOn = useCluster((s) => s.mapGrid);
  const tzOn = useCluster((s) => s.mapTimezones);

  const cq = useZoneSet(cqOn, loadCqZones);
  const itu = useZoneSet(ituOn, loadItuZones);
  const tz = useZoneSet(tzOn, loadTimezones);

  const path = useMemo(() => geoPath(projection), [projection]);
  const d = (obj: GeoAny): string => {
    try {
      return path(obj) ?? "";
    } catch {
      return "";
    }
  };
  const proj = (ll: [number, number]): [number, number] | null => {
    try {
      const xy = projection(ll);
      return xy && Number.isFinite(xy[0]) && Number.isFinite(xy[1]) ? [xy[0], xy[1]] : null;
    } catch {
      return null;
    }
  };

  // ── static (view-independent) geometry ──
  const cqLines = useMemo(() => (cq ? d(cq.lines) : ""), [cq, path]); // eslint-disable-line react-hooks/exhaustive-deps
  const ituLines = useMemo(() => (itu ? d(itu.lines) : ""), [itu, path]); // eslint-disable-line react-hooks/exhaustive-deps
  const tzLines = useMemo(() => (tz ? d(tz.lines) : ""), [tz, path]); // eslint-disable-line react-hooks/exhaustive-deps
  const tzFills = useMemo(() => {
    if (!tz) return null;
    const parts: [string, string[]][] = [
      ["a", []],
      ["b", []],
    ];
    for (const f of tz.features) {
      const odd = Math.floor(Math.abs(f.properties.n) + 0.001) % 2;
      parts[odd][1].push(d(f.geometry as GeoAny));
    }
    return parts.map(([k, ds]) => [k, ds.join("")] as const);
  }, [tz, path]); // eslint-disable-line react-hooks/exhaustive-deps

  const regions = useMemo(() => {
    if (!regionsOn) return null;
    const polys = REGION_POLYGONS.map((r) => ({
      region: r.region,
      d: d({ type: "Polygon", coordinates: [smallSideRing(r.ring)] }),
    }));
    const extras = ([1, 2, 3] as const).map((region) => ({
      region,
      d: countries
        ? d({
            type: "FeatureCollection",
            features: countries.features.filter((f: GeoAny) =>
              REGION_COUNTRY_OVERRIDES[region].includes(String(f.id).padStart(3, "0")),
            ),
          })
        : "",
    }));
    return { polys, extras };
  }, [regionsOn, path, countries]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── view-dependent: labels + the locator grid ──
  const onScreen = (b: [number, number], pad = 10) => {
    const sx = b[0] * view.k + view.x;
    const sy = b[1] * view.k + view.y;
    return sx > -pad && sx < w + pad && sy > -pad && sy < h + pad;
  };

  const zoneLabels = (
    set: ZoneSet | null,
    text: (n: number) => string,
    minPx: number,
  ): { x: number; y: number; t: string }[] => {
    if (!set) return [];
    const items: { x: number; y: number; t: string }[] = [];
    for (const f of set.features) {
      const xy = proj(f.properties.l);
      if (xy && onScreen(xy)) items.push({ x: xy[0], y: xy[1], t: text(f.properties.n) });
    }
    return declutter(items, minPx / view.k);
  };

  const cqLabels = useMemo(
    () => zoneLabels(cqOn ? cq : null, (n) => String(n), 14),
    [cq, cqOn, projection, view, w, h], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const ituLabels = useMemo(
    () => zoneLabels(ituOn ? itu : null, (n) => String(n), 14),
    [itu, ituOn, projection, view, w, h], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const tzLabels = useMemo(
    () => zoneLabels(tzOn ? tz : null, utcLabel, 52),
    [tz, tzOn, projection, view, w, h], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const grid = useMemo(() => {
    if (!gridOn) return null;
    const vg = viewGeometry(projection, view, w, h);
    if (!vg) return null;
    const { x0, x1, y0, y1, pxLon, pxLat } = vg;
    const plan = gridPlan(pxLon, pxLat);

    const levels: { chars: number; d: string }[] = [];
    for (const { level } of plan) {
      const nLines = (x1 - x0) / level.dLon + (y1 - y0) / level.dLat;
      if (nLines > 700) continue;
      const g = geoGraticule()
        .extent([
          [x0, y0],
          [x1, y1],
        ])
        .step([level.dLon, level.dLat])
        .precision(level.chars === 2 ? 5 : 2);
      levels.push({ chars: level.chars, d: d(g()) });
    }

    // labels: the finest level with room for the full locator; a still finer
    // level that only has room for its two-letter suffix is drawn on top of it
    // (so `JN97` + `pm` reads as `JN97pm`). A cell's label sits at the centre of
    // its *visible* part, so a cell bigger than the screen still gets one.
    const labels: { x: number; y: number; t: string; sfx?: boolean }[] = [];
    const place = (level: (typeof plan)[number]["level"], sfx: boolean) => {
      const { dLon, dLat, chars } = level;
      const i0 = Math.floor((x0 + 180) / dLon);
      const i1 = Math.ceil((x1 + 180) / dLon);
      const j0 = Math.floor((y0 + 90) / dLat);
      const j1 = Math.ceil((y1 + 90) / dLat);
      if ((i1 - i0) * (j1 - j0) > 2000) return;
      for (let i = i0; i < i1; i++) {
        for (let j = j0; j < j1; j++) {
          const cLo = -180 + i * dLon;
          const rLo = -90 + j * dLat;
          const lon = (Math.max(cLo, x0) + Math.min(cLo + dLon, x1)) / 2;
          const lat = (Math.max(rLo, y0) + Math.min(rLo + dLat, y1)) / 2;
          if (lon > 180 || lat > 90) continue;
          const xy = proj([lon, lat]);
          if (!xy || !onScreen(xy, 0)) continue;
          const t = lonLatToLocator(cLo + dLon / 2, rLo + dLat / 2, chars);
          labels.push({ x: xy[0], y: xy[1], t: sfx ? t.slice(4) : t, sfx });
        }
      }
    };
    const full = [...plan].reverse().find((p) => p.labels === "full");
    if (full) place(full.level, false);
    const sfx = plan.find((p) => p.labels === "suffix");
    if (sfx && full && full.level.chars === 4) place(sfx.level, true);
    return { levels, labels };
  }, [gridOn, projection, view, w, h, path]); // eslint-disable-line react-hooks/exhaustive-deps

  // Labels keep a constant on-screen size via a counter-scale on the text
  // itself (translate to the anchor, scale 1/k) rather than a tiny `font-size`
  // — WebKit drops/clamps sub-pixel font sizes, which hid every label once
  // zoomed in.
  const at = (x: number, y: number) => `translate(${x} ${y}) scale(${1 / view.k})`;

  return (
    <>
      {regions && (
        <g className="wm-regions">
          <g className="wm-region-fills">
            {regions.polys.map((r) => (
              <path key={`rp${r.region}`} className={`wm-region r${r.region}`} d={r.d} />
            ))}
            {regions.extras.map((r) => (
              <path key={`re${r.region}`} className={`wm-region r${r.region} extra`} d={r.d} />
            ))}
          </g>
          {REGION_POLYGONS.map((r) => {
            const xy = proj(REGION_LABEL_POS[r.region]);
            return xy ? (
              <text
                key={`rl${r.region}`}
                className="wm-region-label"
                transform={at(xy[0], xy[1])}
                fontSize={22}
              >
                {tr(`map.ituRegionN`, { n: r.region })}
              </text>
            ) : null;
          })}
        </g>
      )}

      {tzOn && tzFills && (
        <g className="wm-tz">
          {tzFills.map(([k, dd]) => (
            <path key={k} className={`wm-tz-fill ${k}`} d={dd} />
          ))}
          <path className="wm-tz-line" d={tzLines} />
          {tzLabels.map((l, i) => (
            <text key={i} className="wm-zone-label tz" transform={at(l.x, l.y)} fontSize={11}>
              {l.t}
            </text>
          ))}
        </g>
      )}

      {ituOn && (
        <g className="wm-zones itu">
          <path className="wm-zone-line itu" d={ituLines} />
          {ituLabels.map((l, i) => (
            <text
              key={i}
              className="wm-zone-label itu"
              transform={at(l.x, l.y)}
              y={7}
              fontSize={11}
            >
              {l.t}
            </text>
          ))}
        </g>
      )}

      {cqOn && (
        <g className="wm-zones cq">
          <path className="wm-zone-line cq" d={cqLines} />
          {cqLabels.map((l, i) => (
            <text
              key={i}
              className="wm-zone-label cq"
              transform={at(l.x, l.y)}
              y={-4}
              fontSize={13}
            >
              {l.t}
            </text>
          ))}
        </g>
      )}

      {grid && (
        <g className="wm-locator">
          {grid.levels.map((l) => (
            <path key={l.chars} className={`wm-locator-line c${l.chars}`} d={l.d} />
          ))}
          {grid.labels.map((l) => (
            <text
              key={`${l.t}${l.sfx ? "s" : ""}${l.x}`}
              className={l.sfx ? "wm-locator-label sfx" : "wm-locator-label"}
              transform={at(l.x, l.y)}
              fontSize={l.sfx ? 10 : l.t.length === 2 ? 15 : l.t.length === 4 ? 12 : 9}
            >
              {l.t}
            </text>
          ))}
        </g>
      )}
    </>
  );
});
