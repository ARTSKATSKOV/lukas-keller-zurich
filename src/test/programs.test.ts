import { describe, expect, it } from "vitest";
import {
  CURRENCY,
  deliverables,
  getProgram,
  logistics,
  programs,
  testimonials,
  type ProgramId,
} from "@/data/programs";

const EXPECTED_DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

describe("programs data specification", () => {
  it("defines three structured CHF programs with complete 7-day microcycles", () => {
    expect(CURRENCY).toBe("CHF");
    expect(programs).toHaveLength(3);

    for (const program of programs) {
      expect(program.price).toBeGreaterThan(0);
      expect(program.weeks).toBeGreaterThan(0);
      expect(program.week.map((d) => d.day)).toEqual(EXPECTED_DAYS);
      const trainDays = program.week.filter((d) => d.type === "train");
      expect(trainDays.length).toBeGreaterThanOrEqual(3);
      for (const day of trainDays) {
        expect(day.code).toBeTruthy();
        expect(day.duration).toBeTruthy();
        expect(day.main?.length).toBeGreaterThan(0);
      }
    }
  });

  it("resolves every valid ProgramId and safely falls back to Alpine Strength", () => {
    expect(getProgram("alpine-strength").price).toBe(149);
    expect(getProgram("peak-engine").price).toBe(129);
    expect(getProgram("precision-core").price).toBe(89);
    expect(getProgram("unknown-id" as ProgramId).id).toBe("alpine-strength");
  });

  it("includes deliverables, client testimonials, and 6 logistics specifications", () => {
    expect(deliverables).toHaveLength(3);
    expect(testimonials).toHaveLength(3);
    expect(logistics).toHaveLength(6);
  });
});
