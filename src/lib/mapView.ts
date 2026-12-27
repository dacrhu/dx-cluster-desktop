/** Pan / zoom limits for the world map: it can't be shrunk or dragged so that it
 *  floats around inside its window. */

export interface MapView {
  k: number;
  x: number;
  y: number;
}

/** The un-zoomed map's bounding box and the window it is shown in, px. */
export interface MapFrame {
  bounds: [[number, number], [number, number]];
  w: number;
  h: number;
  /** `height`: the map always fills the window top to bottom (flat projection).
   *  `whole`: it may shrink until all of it is visible (azimuthal disc). */
  fit: "height" | "whole";
}

export const MAX_ZOOM = 600;

export function minZoom({ bounds: [[x0, y0], [x1, y1]], w, h, fit }: MapFrame): number {
  const byHeight = h / (y1 - y0);
  return fit === "height" ? byHeight : Math.min(byHeight, w / (x1 - x0));
}

/** One axis: centred while the map is narrower than the window, otherwise no gap
 *  is allowed at either edge. */
function clampAxis(offset: number, lo: number, hi: number, k: number, size: number): number {
  const span = (hi - lo) * k;
  if (span <= size) return (size - span) / 2 - lo * k;
  // `+ 0` turns -0 into 0
  return Math.min(-lo * k, Math.max(size - hi * k, offset)) + 0;
}

/** `view` forced into the limits; the same object when it already is. A zoom
 *  correction keeps the window's centre where it was. */
export function clampView(view: MapView, frame: MapFrame): MapView {
  const { bounds, w, h } = frame;
  const k = Math.min(MAX_ZOOM, Math.max(minZoom(frame), view.k));
  const s = k / view.k;
  const x = clampAxis(w / 2 - s * (w / 2 - view.x), bounds[0][0], bounds[1][0], k, w);
  const y = clampAxis(h / 2 - s * (h / 2 - view.y), bounds[0][1], bounds[1][1], k, h);
  return k === view.k && x === view.x && y === view.y ? view : { k, x, y };
}
