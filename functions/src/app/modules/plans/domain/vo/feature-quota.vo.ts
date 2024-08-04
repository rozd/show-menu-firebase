import {FeatureQuotaUnit} from "./feature-quota-unit.enum";

export interface FeatureQuota {
  unit: FeatureQuotaUnit;
  limit: number;
}
