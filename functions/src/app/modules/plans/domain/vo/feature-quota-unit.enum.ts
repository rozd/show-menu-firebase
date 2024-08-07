export const FeatureQuotaUnitValues = ["duration", "count", "level"] as const;
export type FeatureQuotaUnit = typeof FeatureQuotaUnitValues[number];

export function isValidFeatureQuotaUnit(unit: FeatureQuotaUnit): boolean {
  return FeatureQuotaUnitValues.includes(unit);
}
