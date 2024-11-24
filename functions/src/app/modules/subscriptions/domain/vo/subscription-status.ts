export enum SubscriptionStatus {
  active = "active",
  expired = "expired",
  cancelled = "cancelled",
  suspended = "suspended",
}

export type SubscriptionStatusUnion = keyof typeof SubscriptionStatus;
