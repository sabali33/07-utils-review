import { describe, expect, it } from "vitest";
import { chunk, formatDuration, parseIsoDate, slugify } from "./utils";

describe("slugify", () => {
  it("lowercases and joins words with dashes", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("removes punctuation", () => {
    expect(slugify("What's new?")).toBe("whats-new");
  });

  it("collapses repeated separators and trims separators at the ends", () => {
    expect(slugify("-- Hello   --- World!! --")).toBe("hello-world");
  });
});

describe("formatDuration", () => {
  it("formats seconds", () => {
    expect(formatDuration(42_000)).toBe("42s");
  });

  it("formats minutes and seconds", () => {
    expect(formatDuration(125_000)).toBe("2m 5s");
  });

  it("formats hours, minutes, and seconds", () => {
    expect(formatDuration(3_723_000)).toBe("1h 2m 3s");
  });

  it("truncates fractional seconds to avoid displaying 60 seconds", () => {
    expect(formatDuration(59_999)).toBe("59s");
  });
});

describe("parseIsoDate", () => {
  it("parses a UTC date-time", () => {
    expect(parseIsoDate("2024-03-15T10:30:00Z")?.toISOString()).toBe(
      "2024-03-15T10:30:00.000Z",
    );
  });

  it("returns null for invalid input", () => {
    expect(parseIsoDate("not a date")).toBeNull();
  });

  it("rejects trailing text and impossible calendar dates", () => {
    expect(parseIsoDate("2024-03-15 surprise")).toBeNull();
    expect(parseIsoDate("2024-02-30")).toBeNull();
  });
});

describe("chunk", () => {
  it("splits an array into chunks", () => {
    expect([...chunk([1, 2, 3, 4, 5], 2)]).toEqual([[1, 2], [3, 4], [5]]);
  });

  it("returns an empty array for empty input", () => {
    expect([...chunk([], 3)]).toEqual([]);
  });

  it("rejects sizes that are not positive integers", () => {
    expect(() => [...chunk([1, 2], 0)]).toThrow(RangeError);
    expect(() => [...chunk([1, 2], -1)]).toThrow(RangeError);
    expect(() => [...chunk([1, 2], 1.5)]).toThrow(RangeError);
  });
});
