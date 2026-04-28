import { CalculationRequest } from "../types/calculation";
import { BUTTON_LABELS, DISPLAY_DEFAULT } from "../config/constants";
import { useState, useCallback } from "react";

interface CalculatorProps {
  onCalculate: (data: CalculationRequest) => void;
  loading: boolean;
}

export default function Calculator({ onCalculate, loading }: CalculatorProps) {
  const [input, setInput] = useState(DISPLAY_DEFAULT);
  const [operator, setOperator] = useState<"sum" | "subtract" | null>(null);
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const handleDigit = useCallback((digit: string) => {
    if (waitingForSecondOperand) {
      setInput(digit);
      setWaitingForSecondOperand(false);
    } else {
      setInput((prev) => (prev === DISPLAY_DEFAULT ? digit : prev + digit));
    }
  }, [waitingForSecondOperand]);

  const handleOperator = useCallback((op: "+" | "-") => {
    const opType = op === "+" ? "sum" : "subtract";
    const currentValue = parseFloat(input);
    if (firstOperand !== null && !waitingForSecondOperand) {
      onCalculate({ operation: operator as "sum" | "subtract", operand1: firstOperand, operand2: currentValue });
    }
    setFirstOperand(currentValue);
    setOperator(opType);
    setWaitingForSecondOperand(true);
  }, [input, firstOperand, operator, waitingForSecondOperand, onCalculate]);

  const handleEquals = useCallback(() => {
    if (firstOperand !== null && operator !== null) {
      const currentValue = parseFloat(input);
      onCalculate({ operation: operator, operand1: firstOperand, operand2: currentValue });
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
    }
  }, [input, firstOperand, operator, onCalculate]);

  const handleClear = useCallback(() => {
    setInput(DISPLAY_DEFAULT);
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  }, []);

  return (
    <div className="calculator">
      <div className="display">
        <span className="display-text">{input}</span>
      </div>
      <div className="buttons">
        <div className="digit-buttons">
          {BUTTON_LABELS.DIGITS.map((digit) => (
            <button key={digit} onClick={() => handleDigit(digit)} disabled={loading}>
              {digit}
            </button>
          ))}
        </div>
        <div className="operator-buttons">
          {BUTTON_LABELS.OPERATORS.map((op) => (
            <button key={op} onClick={() => handleOperator(op)} disabled={loading}>
              {op}
            </button>
          ))}
          <button onClick={handleEquals} disabled={loading}>
            {BUTTON_LABELS.EQUALS}
          </button>
          <button onClick={handleClear} disabled={loading}>
            {BUTTON_LABELS.CLEAR}
          </button>
        </div>
      </div>
    </div>
  );
}
