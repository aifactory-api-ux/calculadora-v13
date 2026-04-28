export interface CalculationRequest {
  operation: "sum" | "subtract";
  operand1: number;
  operand2: number;
}

export interface CalculationResponse {
  result: number;
  operation: "sum" | "subtract";
  operand1: number;
  operand2: number;
  calculationId: string;
  timestamp: string;
}
