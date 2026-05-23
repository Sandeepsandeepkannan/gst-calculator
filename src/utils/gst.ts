import { GSTCalculationInput, GSTResult } from "@/types";

/**
 * Calculate GST — Add mode: gstAmount = (amount * rate) / 100
 * Remove mode: originalAmount = amount / (1 + rate / 100)
 */
export function calculateGST({ amount, rate, mode }: GSTCalculationInput): GSTResult {
  if (mode === "add") {
    const gstAmount = (amount * rate) / 100;
    const finalAmount = amount + gstAmount;
    return {
      originalAmount: amount,
      gstAmount: parseFloat(gstAmount.toFixed(2)),
      finalAmount: parseFloat(finalAmount.toFixed(2)),
      gstRate: rate,
      mode,
    };
  } else {
    const originalAmount = amount / (1 + rate / 100);
    const gstAmount = amount - originalAmount;
    return {
      originalAmount: parseFloat(originalAmount.toFixed(2)),
      gstAmount: parseFloat(gstAmount.toFixed(2)),
      finalAmount: amount,
      gstRate: rate,
      mode,
    };
  }
}

/** Format a number as Indian Rupee currency */
export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Format result as a copyable text string */
export function formatResultText(result: GSTResult): string {
  const lines = [
    `GST Calculator Result`,
    `─────────────────────`,
    `Mode: ${result.mode === "add" ? "Add GST" : "Remove GST"}`,
    `GST Rate: ${result.gstRate}%`,
    `Original Amount: ${formatINR(result.originalAmount)}`,
    `GST Amount: ${formatINR(result.gstAmount)}`,
    `Final Amount: ${formatINR(result.finalAmount)}`,
  ];
  return lines.join("\n");
}

/** Validate user input — returns error string or null */
export function validateAmount(raw: string): string | null {
  if (!raw || raw.trim() === "") return "Please enter an amount.";
  const num = parseFloat(raw);
  if (isNaN(num)) return "Enter a valid number.";
  if (num <= 0) return "Amount must be greater than zero.";
  if (num > 10_000_000) return "Amount cannot exceed ₹1 crore.";
  return null;
}
