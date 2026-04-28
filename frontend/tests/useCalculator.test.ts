import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCalculator } from "../src/hooks/useCalculator";
import { CalculationResponse } from "../src/types/calculation";

describe("useCalculator", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    vi.stubGlobal("localStorage", {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
      removeItem: vi.fn(),
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should initialize with null state", () => {
    const { result } = renderHook(() => useCalculator());
    expect(result.current.result).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("should calculate successfully", async () => {
    const mockResponse: CalculationResponse = {
      result: 15,
      operation: "sum",
      operand1: 10,
      operand2: 5,
      calculationId: "calc-123",
      timestamp: "2024-06-30T12:00:00Z",
    };
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { result } = renderHook(() => useCalculator());
    await act(async () => {
      await result.current.calculate({
        operation: "sum",
        operand1: 10,
        operand2: 5,
      });
    });

    expect(result.current.result?.result).toBe(15);
    expect(result.current.loading).toBe(false);
  });

  it("should handle calculation failure", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
    });

    const { result } = renderHook(() => useCalculator());
    await act(async () => {
      await result.current.calculate({
        operation: "sum",
        operand1: 10,
        operand2: 5,
      });
    });

    expect(result.current.error).toBe("Calculation failed");
  });

  it("should handle network error during calculation", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(new Error("Network error"));

    const { result } = renderHook(() => useCalculator());
    await act(async () => {
      await result.current.calculate({
        operation: "subtract",
        operand1: 10,
        operand2: 3,
      });
    });

    expect(result.current.error).toBe("Network error");
  });
});