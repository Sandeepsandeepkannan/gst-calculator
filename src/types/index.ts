// GST Calculator Types

export type GSTMode = "add" | "remove";

export type GSTSlab = 5 | 12 | 18 | 28;

export interface GSTResult {
  originalAmount: number;
  gstAmount: number;
  finalAmount: number;
  gstRate: number;
  mode: GSTMode;
}

export interface GSTCalculationInput {
  amount: number;
  rate: GSTSlab;
  mode: GSTMode;
}
