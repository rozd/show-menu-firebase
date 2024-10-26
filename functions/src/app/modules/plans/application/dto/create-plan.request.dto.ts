import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {IsLocalizedString} from "../../../shared/validator/is-localized-string";
import {
  ArrayNotEmpty,
  ArrayUnique,
  IsBoolean,
  IsString,
  ValidateNested
} from "class-validator";
import {PlanPriceDTO} from "./plan-price.dto";
import {PlanFeatureDTO} from "./plan-feature.dto";
import {CreatePlanProps} from "../../domain/entity/plan.props";
import {
  ArrayOfInstancesOf
} from "../../../../../lib/validators/array-of-instances-of";

export class CreatePlanRequest {

  @IsString()
  readonly SKU!: string;

  @IsLocalizedString()
  readonly name!: LocalizedString;

  @IsLocalizedString()
  readonly description!: LocalizedString;

  @IsBoolean()
  readonly isActive!: boolean;

  @ArrayNotEmpty()
  @ValidateNested({each: true})
  @ArrayOfInstancesOf(PlanPriceDTO)
  @ArrayUnique(o => o.duration)
  readonly prices!: PlanPriceDTO[];

  @ArrayNotEmpty()
  @ValidateNested({each: true})
  @ArrayOfInstancesOf(PlanFeatureDTO)
  @ArrayUnique(o => o.featureId)
  readonly features!: PlanFeatureDTO[];

  constructor(data: Partial<CreatePlanRequest>) {
    this.SKU = data.SKU!;
    this.name = data.name!;
    this.description = data.description!;
    this.isActive = data.isActive!;
    this.prices = data.prices!.map(price => new PlanPriceDTO(price));
    this.features = data.features!.map(feature => new PlanFeatureDTO(feature));
  }

  toProps(): CreatePlanProps {
    return {
      SKU: this.SKU,
      name: this.name,
      description: this.description,
      isActive: this.isActive,
      prices: this.prices.map(price => price.toPlanPrice()),
      features: this.features.map(feature => feature.toPlanFeature()),
    };
  }
}
