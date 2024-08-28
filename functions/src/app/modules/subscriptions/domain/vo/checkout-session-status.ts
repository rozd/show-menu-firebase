export enum CheckoutSessionStatus {
  pending = "pending",
  cancelled = "cancelled",
  success = "success",
  failure = "failure",
}

export type CheckoutSessionStatusUnion = keyof typeof CheckoutSessionStatus;
