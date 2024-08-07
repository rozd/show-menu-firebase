import {
  FeatureQuotaUnit,
  FeatureQuotaUnitValues
} from "../../domain/vo/feature-quota-unit.enum";
import {IsIn, IsNumber} from "class-validator";
import {FeatureQuota} from "../../domain/vo/feature-quota.vo";

export class FeatureQuotaDTO {

  @IsIn(FeatureQuotaUnitValues)
  readonly unit!: FeatureQuotaUnit;

  @IsNumber()
  readonly limit!: number;

  constructor(data: Partial<FeatureQuotaDTO>) {
    this.unit = data.unit!;
    this.limit = data.limit!;
  }

  toFeatureQuota(): FeatureQuota {
    return new FeatureQuota({
      unit: this.unit,
      limit: this.limit
    });
  }
}
