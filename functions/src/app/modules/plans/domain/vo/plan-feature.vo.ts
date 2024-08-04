import {FeatureQuota} from "./feature-quota.vo";
import {FeatureId} from "../entity/feature.entity";

export interface PlanFeature {
  featureId: FeatureId;
  quota: FeatureQuota;
}
