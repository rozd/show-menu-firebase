export const PaymentStatusValues = ["pending", "paid", "failed", "refunded", "cancelled"] as const;
export type PaymentStatus = typeof PaymentStatusValues[number];

export function isValidPaymentStatus(unit: PaymentStatus): boolean {
  return PaymentStatusValues.includes(unit);
}
