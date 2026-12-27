import { describe, expect, it } from "vitest";
import { confirmWindowSec, filterConfirmed, spotterCounter } from "./confirm";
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

describe("spotterCounter", () => {
  const at = (by: string, t: number, khz = 3570) => ({ ...sp("UA3UBV", by, khz), received_at: t });
  const count = (seen: EnrichedSpot[], spot: EnrichedSpot) => spotterCounter(seen, 600)(spot);

  it("includes the spot's own spotter, once", () => {
    expect(count([at("A", 1000)], at("B", 1000))).toBe(2);
    expect(count([at("A", 1000)], at("A", 1000))).toBe(1);
  });

  it("does not count a report a few kHz away", () => {
    expect(count([at("A", 1000, 3573)], at("B", 1000))).toBe(1);
  });

  it("does not count a report outside the time window", () => {
    expect(count([at("A", 0)], at("B", 17 * 60))).toBe(1);
    expect(count([at("A", 500)], at("B", 17 * 60))).toBe(2);
  });

  it("falls back to 15 minutes without an age cap", () => {
    expect(confirmWindowSec(0)).toBe(900);
    expect(confirmWindowSec(10)).toBe(600);
  });
});
