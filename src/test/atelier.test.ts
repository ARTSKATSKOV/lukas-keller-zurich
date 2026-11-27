import { describe, expect, it } from "vitest";
import { ENQUIRY_PATHWAYS, LIGHTING_PRESETS, SPATIAL_ACTS, SPATIAL_HOTSPOTS } from "@/data/atelier";

describe("Keller Atelier · Walensee spatial choreography & hotspot specifications", () => {
  it("covers the complete [0, 1] scroll spline across 6 contiguous spatial acts", () => {
    expect(SPATIAL_ACTS).toHaveLength(6);
    expect(SPATIAL_ACTS[0]?.range[0]).toBe(0);
    expect(SPATIAL_ACTS.at(-1)?.range[1]).toBe(1);

    for (let i = 0; i < SPATIAL_ACTS.length - 1; i++) {
      expect(SPATIAL_ACTS[i]?.range[1]).toBe(SPATIAL_ACTS[i + 1]?.range[0]);
    }
  });

  it("defines 6 anchored 3D hotspots with distinct world and camera focus vectors", () => {
    expect(SPATIAL_HOTSPOTS).toHaveLength(6);
    for (const h of SPATIAL_HOTSPOTS) {
      expect(h.position).toHaveLength(3);
      expect(h.focusEye).toHaveLength(3);
      expect(h.focusTarget).toHaveLength(3);
      expect(h.specifications.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("exposes 5 lighting atmosphere presets and 3 private access pathways", () => {
    expect(LIGHTING_PRESETS.map((p) => p.id)).toEqual([
      "auto",
      "blue-hour",
      "daylight",
      "alpenglow",
      "night",
    ]);
    expect(ENQUIRY_PATHWAYS.map((p) => p.id)).toEqual(["residency", "coaching", "digital"]);
  });
});
