import {
  isValidSubscriptionDuration,
  SubscriptionDuration
} from "../../../subscriptions/domain/vo/subscription-duration.enum";
import {Price, PriceProps} from "../../../subscriptions/domain/vo/price.vo";
import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";

export interface PlanPriceProps {
  price: PriceProps;
  duration: SubscriptionDuration;
}

export class PlanPrice extends ValueObject<PlanPriceProps> {

  private _price: Price | null = null;
  get price(): Price {
    if (!this._price) {
      this._price = new Price(this.props.price);
    }
    return this._price;
  }

  get duration(): SubscriptionDuration {
    return this.props.duration;
  }

  protected validate(props: PlanPriceProps): void {
    if (!props.price) {
      throw new Error("Price is required");
    }
    if (!props.duration) {
      throw new Error("Duration is required");
    }
    if (!isValidSubscriptionDuration(props.duration)) {
      throw new Error("Invalid duration");
    }
  }
}
