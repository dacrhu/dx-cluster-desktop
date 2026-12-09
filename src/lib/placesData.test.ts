import { describe, expect, it } from "vitest";
import { minPopFor, pickPlaces, type PlaceSet } from "./placesData";

const set = (rows: [string, number, number, number][]): PlaceSet => ({
  name: rows.map((r) => r[0]),
  lon: Float32Array.from(rows.map((r) => r[1])),
  lat: Float32Array.from(rows.map((r) => r[2])),
  pop: Int32Array.from(rows.map((r) => r[3])),
});
// 1 base unit = 1 degree, identity-ish projection
const proj = (ll: [number, number]): [number, number] => [ll[0] * 10, -ll[1] * 10];
const box = { x0: -180, x1: 180, y0: -90, y1: 90 };
const view = { k: 1, x: 900, y: 900 };

describe("minPopFor", () => {
  it("falls as you zoom in", () => {
    expect(minPopFor(2)).toBeGreaterThan(minPopFor(20));
    expect(minPopFor(20)).toBeGreaterThan(minPopFor(300));
    expect(minPopFor(300)).toBe(0);
  });
});

describe("pickPlaces", () => {
  it("keeps the bigger of two overlapping labels", () => {
    const s = set([
      ["Budapest", 19, 47, 1_700_000],
      ["Budaors", 19.01, 47.0, 25_000],
      ["Wien", 5, 48, 1_900_000],
    ]);
    const out = pickPlaces([s], box, 0, proj, view, 1800, 1800);
    expect(out.map((p) => p.name).sort()).toEqual(["Budapest", "Wien"]);
  });
  it("applies the population floor and the viewport", () => {
    const s = set([
      ["Big", 0, 0, 2_000_000],
      ["Small", 5, 5, 2_000],
      ["Off", 100, 0, 5_000_000],
    ]);
    const out = pickPlaces([s], box, 10_000, proj, view, 910, 910);
    expect(out.map((p) => p.name)).toEqual(["Big"]);
  });
});
