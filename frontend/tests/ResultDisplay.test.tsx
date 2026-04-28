import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ResultDisplay from "../src/components/ResultDisplay";

describe("ResultDisplay", () => {
  it("renders placeholder when no result", () => {
    render(<ResultDisplay result={null} />);
    expect(screen.getByText("0")).toBeDefined();
  });

  it("renders result value when provided", () => {
    render(
      <ResultDisplay
        result={{
          result: 42,
          operation: "sum",
          operand1: 20,
          operand2: 22,
          calculationId: "test-id",
          timestamp: "2024-06-30T12:00:00Z",
        }}
      />
    );
    expect(screen.getByText("42")).toBeDefined();
  });
});
