export enum SubscriptionStatus {
  pending = "pending",
  active = "active",
  expired = "expired",
  cancelled = "cancelled",
  suspended = "suspended",
}

export type SubscriptionStatusUnion = keyof typeof SubscriptionStatus;
