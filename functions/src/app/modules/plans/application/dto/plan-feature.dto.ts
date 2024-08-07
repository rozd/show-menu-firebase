import {IsNotEmpty, IsString, ValidateNested} from "class-validator";
import {FeatureQuotaDTO} from "./feature-quota.dto";
import {PlanFeature} from "../../domain/vo/plan-feature.vo";

export class PlanFeatureDTO {
  @IsString()
  @IsNotEmpty()
  readonly featureId!: string;

  @IsNotEmpty()
  @ValidateNested()
  readonly quota!: FeatureQuotaDTO;

  constructor(data: Partial<PlanFeatureDTO>) {
    this.featureId = data.featureId!;
    this.quota = new FeatureQuotaDTO(data.quota!);
  }

  toPlanFeature(): PlanFeature {
    return new PlanFeature({
      featureId: this.featureId,
      quota: this.quota,
    });
  }
}
