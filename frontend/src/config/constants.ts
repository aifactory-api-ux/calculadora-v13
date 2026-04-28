export const BUTTON_LABELS = {
  DIGITS: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  OPERATORS: ["+", "-"],
  EQUALS: "=",
  CLEAR: "C",
} as const;

export const DISPLAY_DEFAULT = "0";

export const OPERATIONS = {
  SUM: "sum",
  SUBTRACT: "subtract",
} as const;
