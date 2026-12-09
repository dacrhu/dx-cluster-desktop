import { memo, useEffect, useMemo, useState } from "react";
import type { GeoProjection } from "d3-geo";
import { useCluster } from "@/store/useCluster";
import { viewGeometry } from "@/lib/viewExtent";
import {
  loadMajorPlaces,
  loadMinorPlaces,
  MAJOR_MIN_POP,
  minPopFor,
  pickPlaces,
  type PlaceSet,
} from "@/lib/placesData";

/** "Detailed" map background: town / city labels (GeoNames), thinned by zoom.
 *  Drawn inside the map's pan/zoom `<g>`; labels keep a constant screen size
 *  through a per-element counter-scale. */
export const MapPlaces = memo(function MapPlaces({
  projection,
  view,
  w,
  h,
}: {
  projection: GeoProjection;
  view: { k: number; x: number; y: number };
  w: number;
  h: number;
}) {
  const on = useCluster((s) => s.mapBackground === "detailed");
  const [major, setMajor] = useState<PlaceSet | null>(null);
  const [minor, setMinor] = useState<PlaceSet | null>(null);

  const vg = useMemo(
    () => (on ? viewGeometry(projection, view, w, h) : null),
    [on, projection, view, w, h],
  );
  const minPop = vg ? minPopFor(Math.max(vg.pxLon, vg.pxLat)) : Infinity;
  const needMinor = minPop < MAJOR_MIN_POP;

  useEffect(() => {
    if (!on || major) return;
    loadMajorPlaces()
      .then(setMajor)
      .catch((e) => console.warn("places failed to load", e));
  }, [on, major]);
  useEffect(() => {
    if (!on || !needMinor || minor) return;
    loadMinorPlaces()
      .then(setMinor)
      .catch((e) => console.warn("places failed to load", e));
  }, [on, needMinor, minor]);

  const marks = useMemo(() => {
    if (!vg || !major) return [];
    const proj = (ll: [number, number]): [number, number] | null => {
      try {
        const xy = projection(ll);
        return xy && Number.isFinite(xy[0]) && Number.isFinite(xy[1]) ? [xy[0], xy[1]] : null;
      } catch {
        return null;
      }
    };
    const sets = needMinor && minor ? [major, minor] : [major];
    return pickPlaces(sets, vg, minPop, proj, view, w, h);
  }, [vg, major, minor, needMinor, minPop, projection, view, w, h]);

  if (!on || marks.length === 0) return null;
  return (
    <g className="wm-places">
      {marks.map((m, i) => (
        <g key={`${m.name}${i}`} transform={`translate(${m.x} ${m.y}) scale(${1 / view.k})`}>
          <circle className="wm-place-dot" r={m.pop >= 1_000_000 ? 2.6 : 1.8} />
          <text className="wm-place-label" x={5} y={0} fontSize={11}>
            {m.name}
          </text>
        </g>
      ))}
    </g>
  );
});
