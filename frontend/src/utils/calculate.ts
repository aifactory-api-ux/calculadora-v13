export function sum(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function roundToPrecision(value: number, precision: number = 10): number {
  return Math.round(value * precision) / precision;
}
