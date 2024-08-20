export const SubscriptionDurationValues = ["yearly", "monthly", "weekly", "daily"] as const;
export type SubscriptionDuration = typeof SubscriptionDurationValues[number];

export function isValidSubscriptionDuration(duration: SubscriptionDuration): boolean {
  return SubscriptionDurationValues.includes(duration);
}
