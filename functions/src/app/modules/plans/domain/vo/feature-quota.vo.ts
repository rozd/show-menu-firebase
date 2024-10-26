import {
  FeatureQuotaUnit,
  isValidFeatureQuotaUnit
} from "./feature-quota-unit.enum";
import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";

export interface FeatureQuotaProps {
  unit: FeatureQuotaUnit;
  limit: number;
}

export class FeatureQuota extends ValueObject<FeatureQuotaProps> {

  get unit(): FeatureQuotaUnit {
    return this.props.unit;
  }

  get limit(): number {
    return this.props.limit;
  }

  get isUnlimited(): boolean {
    return this.limit <= 0;
  }

  protected validate(props: FeatureQuotaProps): void {
    if (!props.unit) {
      throw new Error("Unit is required");
    }
    if (!props.limit && props.limit !== 0) {
      throw new Error("Limit is required");
    }
    if (!isValidFeatureQuotaUnit(props.unit)) {
      throw new Error("Invalid unit");
    }
  }

}
