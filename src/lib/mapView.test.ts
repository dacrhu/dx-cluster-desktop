import { describe, expect, it } from "vitest";
import { clampView, minZoom, type MapFrame } from "./mapView";

// A 2:1 map fitted by width into a squarer window.
const frame: MapFrame = {
  bounds: [
    [0, 100],
    [800, 500],
  ],
  w: 800,
  h: 600,
  fit: "height",
};

describe("map view limits", () => {
  it("cannot shrink below the window height", () => {
    expect(minZoom(frame)).toBe(1.5);
    const v = clampView({ k: 1, x: 0, y: 0 }, frame);
    expect(v).toEqual({ k: 1.5, x: -200, y: -150 });
  });

  it("cannot be dragged off an edge", () => {
    expect(clampView({ k: 2, x: 500, y: 500 }, frame)).toEqual({ k: 2, x: 0, y: -200 });
    expect(clampView({ k: 2, x: -5000, y: -5000 }, frame)).toEqual({ k: 2, x: -800, y: -400 });
  });

  it("centres an axis that is smaller than the window", () => {
    const wide: MapFrame = { ...frame, w: 2000, h: 400, bounds: frame.bounds };
    expect(clampView({ k: 1, x: 300, y: 0 }, wide)).toEqual({ k: 1, x: 600, y: -100 });
  });

  it("lets the whole disc stay visible", () => {
    expect(minZoom({ ...frame, fit: "whole" })).toBe(1);
  });

  it("keeps the object when nothing changes", () => {
    const v = { k: 2, x: -100, y: -300 };
    expect(clampView(v, frame)).toBe(v);
  });
});
