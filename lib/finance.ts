export type InvoiceLineItem = {
  description: string;
  quantity: number;
  unitPriceCents: number;
};

export type InvoiceCalculation = {
  subtotalCents: number;
  discountCents: number;
  taxCents: number;
  totalCents: number;
};

/**
 * Server-side invoice calculation in integer cents to prevent floating-point drift.
 */
export function calculateInvoiceTotals(
  items: InvoiceLineItem[],
  discountCents = 0,
  taxRateBps = 0,
): InvoiceCalculation {
  const safeDiscount = Math.max(0, Math.trunc(discountCents));
  const safeTaxBps = Math.max(0, Math.min(5000, Math.trunc(taxRateBps)));

  const subtotalCents = items.reduce((sum, item) => {
    const qty = Math.max(0, Math.trunc(item.quantity));
    const price = Math.max(0, Math.trunc(item.unitPriceCents));
    return sum + qty * price;
  }, 0);

  const taxableBase = Math.max(0, subtotalCents - safeDiscount);
  const taxCents = Math.round((taxableBase * safeTaxBps) / 10_000);
  const totalCents = taxableBase + taxCents;

  return {
    subtotalCents,
    discountCents: Math.min(safeDiscount, subtotalCents),
    taxCents,
    totalCents,
  };
}

/**
 * Derives invoice payment status strictly from verified payment records.
 */
export function deriveInvoiceStatus(
  totalCents: number,
  verifiedPaidCents: number,
  dueDateIso: string,
  currentStatus: string,
): "Draft" | "Issued" | "Partial" | "Paid" | "Overdue" | "Void" {
  if (currentStatus === "Draft" || currentStatus === "Void") return currentStatus;
  if (verifiedPaidCents >= totalCents && totalCents > 0) return "Paid";
  if (verifiedPaidCents > 0 && verifiedPaidCents < totalCents) return "Partial";

  const due = Date.parse(dueDateIso);
  if (!Number.isNaN(due) && due < Date.now()) return "Overdue";
  return "Issued";
}

export function formatCurrencyCents(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(cents / 100);
}
