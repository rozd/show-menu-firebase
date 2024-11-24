export enum PaymentStatus {
  pending = "pending",
  paid = "paid",
  cancelled = "cancelled",
  refunded = "refunded",
  failed = "failed",
}

export type PaymentStatusUnion = keyof typeof PaymentStatus;
