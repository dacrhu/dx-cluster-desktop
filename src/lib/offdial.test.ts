import { describe, expect, it } from "vitest";
import { isOffDial } from "./offdial";
import { compileQuery } from "./query";
import type { EnrichedSpot, Mode } from "./types";

const sp = (freq_khz: number, comment: string, mode: Mode = "DIGI") =>
  ({ freq_khz, comment, mode, dx_call: "HL1AA" }) as EnrichedSpot;

describe("isOffDial", () => {
  it("accepts the usual dial and its audio passband", () => {
    for (const f of [7073.6, 7074, 7075.9, 7078, 50323, 144174]) {
      expect(isOffDial(sp(f, "FT8 -10dB"))).toBe(false);
    }
    expect(isOffDial(sp(7047.5, "FT4 -9dB"))).toBe(false);
  });

  it("accepts skimmers reporting a few kHz below the dial", () => {
    expect(isOffDial(sp(3570, "FT8 -17dB"))).toBe(false);
    expect(isOffDial(sp(21070, "FT8"))).toBe(false);
    expect(isOffDial(sp(3567, "FT8"))).toBe(true);
  });

  it("flags FT8 / FT4 elsewhere", () => {
    expect(isOffDial(sp(7043, "FT8 -10dB"))).toBe(true);
    expect(isOffDial(sp(14090, "ft8 up"))).toBe(true);
    expect(isOffDial(sp(7043, "FT4"))).toBe(true);
    // the FT4 channel is not an FT8 one
    expect(isOffDial(sp(7047.5, "FT8"))).toBe(true);
  });

  it("treats F/H and MSHV comments as FT8", () => {
    expect(isOffDial(sp(14090, "F/H up 2"))).toBe(true);
    expect(isOffDial(sp(14090, "MSHV", "SSB"))).toBe(true);
  });

  it("ignores other modes and comment-less spots", () => {
    expect(isOffDial(sp(14090, "RTTY"))).toBe(false);
    expect(isOffDial(sp(14090, ""))).toBe(false);
    expect(isOffDial(sp(14025, "CW 20dB", "CW"))).toBe(false);
  });

  it("is the `offdial` query flag", () => {
    expect(compileQuery("offdial")(sp(14090, "FT8"))).toBe(true);
    expect(compileQuery("-offdial")(sp(14074, "FT8"))).toBe(true);
  });
});
