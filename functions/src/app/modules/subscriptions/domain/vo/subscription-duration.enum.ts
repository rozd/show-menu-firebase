import {addDays, addMonths, addWeeks, addYears} from "date-fns";

export const SubscriptionDurationValues = ["yearly", "monthly", "weekly", "daily"] as const;
export type SubscriptionDuration = typeof SubscriptionDurationValues[number];

export function isValidSubscriptionDuration(duration: SubscriptionDuration): boolean {
  return SubscriptionDurationValues.includes(duration);
}

export function durationFromPeriodicity(periodicity: SubscriptionDuration) {
  switch (periodicity) {
  case "yearly":
    return 365 * 24 * 60 * 60 * 1000;
  case "monthly":
    return 30 * 24 * 60 * 60 * 1000;
  case "weekly":
    return 7 * 24 * 60 * 60 * 1000;
  case "daily":
    return 24 * 60 * 60 * 1000;
  }
}

export function addDuration(date: Date, duration: SubscriptionDuration): Date {
  switch (duration) {
  case "yearly":
    return addYears(date, 1);
  case "monthly":
    return addMonths(date, 1);
  case "weekly":
    return addWeeks(date, 1);
  case "daily":
    return addDays(date, 1);
  }
}
