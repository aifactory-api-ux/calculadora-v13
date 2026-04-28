import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Calculator from "../src/components/Calculator";
import { CalculationRequest } from "../src/types/calculation";

describe("Calculator", () => {
  const mockOnCalculate = async (data: CalculationRequest) => {};

  it("renders calculator buttons", () => {
    render(<Calculator onCalculate={mockOnCalculate} loading={false} />);
    expect(screen.getByText("1")).toBeDefined();
    expect(screen.getByText("2")).toBeDefined();
    expect(screen.getByText("+")).toBeDefined();
    expect(screen.getByText("-")).toBeDefined();
    expect(screen.getByText("=")).toBeDefined();
    expect(screen.getByText("C")).toBeDefined();
  });

  it("displays initial value", () => {
    render(<Calculator onCalculate={mockOnCalculate} loading={false} />);
    expect(screen.getByText("0")).toBeDefined();
  });

  it("handles digit click", () => {
    render(<Calculator onCalculate={mockOnCalculate} loading={false} />);
    const button = screen.getByText("5");
    fireEvent.click(button);
  });

  it("handles clear button", () => {
    render(<Calculator onCalculate={mockOnCalculate} loading={false} />);
    const clearButton = screen.getByText("C");
    fireEvent.click(clearButton);
    expect(screen.getByText("0")).toBeDefined();
  });
});
