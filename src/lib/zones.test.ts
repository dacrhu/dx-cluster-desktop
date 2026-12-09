import { describe, expect, it } from "vitest";
import { locatorToLonLat } from "./grid";
import {
  declutter,
  gridPlan,
  lonLatToLocator,
  smallSideRing,
  utcLabel,
  REGION_POLYGONS,
} from "./zones";
import { geoArea } from "d3-geo";

describe("lonLatToLocator", () => {
  it("round-trips with locatorToLonLat", () => {
    for (const g of ["JN97", "FN31", "JN97ab", "QF22", "AA00", "RR99"]) {
      const ll = locatorToLonLat(g)!;
      const back = lonLatToLocator(ll[0], ll[1], g.length as 4 | 6);
      expect(back.toUpperCase().slice(0, 4)).toBe(g.toUpperCase().slice(0, 4));
      if (g.length === 6) expect(back).toBe(g.slice(0, 4).toUpperCase() + g.slice(4).toLowerCase());
    }
  });
  it("field only", () => expect(lonLatToLocator(19, 47, 2)).toBe("JN"));
  it("clamps the poles / antimeridian", () => {
    expect(lonLatToLocator(180, 90, 4)).toBe("RR99");
    expect(lonLatToLocator(-180, -90, 4)).toBe("AA00");
  });
});

describe("gridPlan", () => {
  it("shows only fields when zoomed out", () => {
    const p = gridPlan(2.5, 2.5);
    expect(p.map((x) => x.level.chars)).toEqual([2]);
  });
  it("adds squares then subsquares as you zoom", () => {
    expect(gridPlan(12, 12).map((x) => x.level.chars)).toEqual([2, 4]);
    expect(gridPlan(400, 400).map((x) => x.level.chars)).toEqual([2, 4, 6]);
  });
});

describe("gridPlan labels", () => {
  it("labels subsquares (JN97PM) once cells are wide enough", () => {
    const p = gridPlan(700, 700);
    expect(p.map((x) => [x.level.chars, x.labels])).toEqual([
      [2, "full"],
      [4, "full"],
      [6, "full"],
    ]);
  });
});

describe("regions", () => {
  it("every region ring is a small-side polygon after orientation", () => {
    for (const r of REGION_POLYGONS) {
      const a = geoArea({ type: "Polygon", coordinates: [smallSideRing(r.ring)] });
      expect(a).toBeLessThan(2 * Math.PI);
    }
  });
});

describe("utcLabel", () => {
  it("formats", () => {
    expect(utcLabel(0)).toBe("UTC");
    expect(utcLabel(1)).toBe("UTC+1");
    expect(utcLabel(5.75)).toBe("UTC+5:45");
    expect(utcLabel(-9.5)).toBe("UTC-9:30");
  });
});

describe("declutter", () => {
  it("drops items too close to a kept one", () => {
    const k = declutter(
      [
        { x: 0, y: 0 },
        { x: 3, y: 0 },
        { x: 20, y: 0 },
      ],
      10,
    );
    expect(k.map((i) => i.x)).toEqual([0, 20]);
  });
});
