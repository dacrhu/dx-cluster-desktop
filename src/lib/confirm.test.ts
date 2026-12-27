import { describe, expect, it } from "vitest";
import { filterConfirmed, spotterCountFor } from "./confirm";
import type { EnrichedSpot } from "./types";

const sp = (dx: string, by: string, khz = 14025): EnrichedSpot =>
  ({ dx_call: dx, spotter: by, spotter_base: by, freq_khz: khz }) as unknown as EnrichedSpot;

describe("filterConfirmed", () => {
  const all = [sp("HA5XX", "DL1A"), sp("HA5XX", "OK1B"), sp("OM3YY", "DL1A")];
  it("min<=1 passes everything", () => {
    expect(filterConfirmed(all, 1)).toBe(all);
  });
  it("keeps only multi-spotter stations", () => {
    expect(filterConfirmed(all, 2).map((s) => s.dx_call)).toEqual(["HA5XX", "HA5XX"]);
  });
  it("same spotter twice counts once", () => {
    expect(filterConfirmed([sp("HA5XX", "DL1A"), sp("HA5XX", "dl1a")], 2)).toEqual([]);
  });
  it("different frequency = different station", () => {
    expect(filterConfirmed([sp("HA5XX", "A", 14025), sp("HA5XX", "B", 14030)], 2)).toEqual([]);
  });
});

describe("spotterCountFor", () => {
  it("widens to a window when asked", () => {
    const spots = [sp("HA5XX", "A", 14090)];
    expect(spotterCountFor(spots, "HA5XX", 14092, "B")).toBe(1);
    expect(spotterCountFor(spots, "HA5XX", 14092, "B", 3)).toBe(2);
  });

  it("includes the incoming spotter", () => {
    expect(spotterCountFor([sp("HA5XX", "A")], "HA5XX", 14025, "B")).toBe(2);
    expect(spotterCountFor([sp("HA5XX", "A")], "HA5XX", 14025, "A")).toBe(1);
  });
});
