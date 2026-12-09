import { describe, expect, it } from "vitest";

import {
  formatInsightsTrendAxisLabel,
  pickTrendLabelIndexes,
  trendBarHeightPercent,
} from "@/modules/orders/insights-trend-display";

describe("trendBarHeightPercent", () => {
  it("keeps zero-sales days flat and scales non-zero bars", () => {
    expect(trendBarHeightPercent(0, 10_000)).toBe(0);
    expect(trendBarHeightPercent(10_000, 10_000)).toBe(100);
    expect(trendBarHeightPercent(5_000, 10_000)).toBe(50);
    expect(trendBarHeightPercent(100, 10_000)).toBe(8);
  });

  it("returns 0 when the max is 0", () => {
    expect(trendBarHeightPercent(0, 0)).toBe(0);
  });
});

describe("formatInsightsTrendAxisLabel", () => {
  it("formats YYYY-MM-DD as a short day label", () => {
    expect(formatInsightsTrendAxisLabel("2026-12-08")).toBe("8 Dec");
    expect(formatInsightsTrendAxisLabel("2026-01-01")).toBe("1 Jan");
  });
});

describe("pickTrendLabelIndexes", () => {
  it("labels every tick for short ranges", () => {
    expect(pickTrendLabelIndexes(5)).toEqual([0, 1, 2, 3, 4]);
  });

  it("thins labels for 30-day ranges while keeping first and last", () => {
    const indexes = pickTrendLabelIndexes(30);
    expect(indexes[0]).toBe(0);
    expect(indexes.at(-1)).toBe(29);
    expect(indexes.length).toBeLessThanOrEqual(7);
    expect(indexes).toEqual([...indexes].sort((a, b) => a - b));
  });
});
