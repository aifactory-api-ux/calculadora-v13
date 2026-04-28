import { sum, subtract, roundToPrecision } from "../src/utils/calculate";

describe("Calculation Utils", () => {
  describe("sum", () => {
    it("should add two integers", () => {
      expect(sum(2, 3)).toBe(5);
    });

    it("should handle decimals like 0.1 + 0.2", () => {
      expect(sum(0.1, 0.2)).toBeCloseTo(0.3, 10);
    });

    it("should handle negative numbers", () => {
      expect(sum(-5, 3)).toBe(-2);
    });
  });

  describe("subtract", () => {
    it("should subtract two integers", () => {
      expect(subtract(5, 3)).toBe(2);
    });

    it("should handle decimals", () => {
      expect(subtract(0.3, 0.1)).toBeCloseTo(0.2, 10);
    });
  });

  describe("roundToPrecision", () => {
    it("should round to specified precision", () => {
      expect(roundToPrecision(0.1 + 0.2, 10)).toBeCloseTo(0.3, 10);
    });
  });
});
