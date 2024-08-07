export const SubscriptionDurationValues = ["yearly", "monthly", "weekly", "daily"] as const;
export type SubscriptionDuration = typeof SubscriptionDurationValues[number];  // "hearts" | "diamonds" | "spades" | "clubs"

export function isValidSubscriptionDuration(duration: SubscriptionDuration): boolean {
  return SubscriptionDurationValues.includes(duration);
}
