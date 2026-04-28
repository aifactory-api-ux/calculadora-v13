import { useState, useCallback } from "react";
import { CalculationRequest, CalculationResponse } from "../types/calculation";

interface UseCalculatorReturn {
  result: CalculationResponse | null;
  loading: boolean;
  error: string | null;
  calculate: (data: CalculationRequest) => Promise<void>;
}

export function useCalculator(): UseCalculatorReturn {
  const [result, setResult] = useState<CalculationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculate = useCallback(async (data: CalculationRequest) => {
    setLoading(true);
    setError(null);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8002";
      const token = localStorage.getItem("token");
      const response = await fetch(`${baseUrl}/api/calculate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Calculation failed");
      const calcResult: CalculationResponse = await response.json();
      setResult(calcResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Calculation failed");
    } finally {
      setLoading(false);
    }
  }, []);

  return { result, loading, error, calculate };
}
