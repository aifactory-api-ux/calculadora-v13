import { CalculationResponse } from "../types/calculation";

interface ResultDisplayProps {
  result: CalculationResponse | null;
}

export default function ResultDisplay({ result }: ResultDisplayProps) {
  return (
    <div className="result-display">
      <div className="display-content">
        {result ? (
          <span className="result-value">{result.result}</span>
        ) : (
          <span className="result-placeholder">0</span>
        )}
      </div>
    </div>
  );
}
