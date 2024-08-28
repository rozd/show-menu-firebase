import {PriceDTO} from "../../../subscriptions/application/dto/price.dto";
import {IsIn, ValidateNested} from "class-validator";
import {
  SubscriptionDuration,
  SubscriptionDurationValues
} from "../../../subscriptions/domain/vo/subscription-duration.enum";
import {PlanPrice} from "../../domain/vo/plan-price.vo";

export class PlanPriceDTO {

  @ValidateNested()
  readonly price!: PriceDTO;

  @IsIn(SubscriptionDurationValues)
  readonly duration!: SubscriptionDuration;

  constructor(data: Partial<PlanPriceDTO>) {
    this.price = new PriceDTO(data.price!);
    this.duration = data.duration!;
  }

  toPlanPrice(): PlanPrice {
    return new PlanPrice({
      price: this.price.toPriceProps(),
      duration: this.duration,
    });
  }
}
