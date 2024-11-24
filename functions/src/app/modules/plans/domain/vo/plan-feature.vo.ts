import {FeatureQuota, FeatureQuotaProps} from "./feature-quota.vo";
import {FeatureId} from "../entity/feature.entity";
import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";

export interface PlanFeatureProps {
  featureId: string;
  quota: FeatureQuotaProps;
}

export class PlanFeature extends ValueObject<PlanFeatureProps> {

  private _featureId: FeatureId | null = null;
  get featureId(): FeatureId {
    if (!this._featureId) {
      this._featureId = new FeatureId(this.props.featureId);
    }
    return this._featureId;
  }

  private _quota: FeatureQuota | null = null;
  get quota(): FeatureQuota {
    if (!this._quota) {
      this._quota = new FeatureQuota(this.props.quota);
    }
    return this._quota;
  }

  protected validate(props: PlanFeatureProps): void {
    if (!props.featureId) {
      throw new Error("FeatureId is required");
    }
    if (!props.quota) {
      throw new Error("Quota is required");
    }
  }
}
