import {OrderProduct, OrderProductProps} from "./order-product.vo";
import {SubscriptionDuration} from "../../../subscriptions/domain/vo/subscription-duration.enum";
import {Plan} from "../../../plans/domain/entity/plan.entity";
import {PlanPrice} from "../../../plans/domain/vo/plan-price.vo";

export interface PlanOrderProductProps extends OrderProductProps {
  duration: SubscriptionDuration;
}

export class PlanOrderProduct extends OrderProduct {
  static fromPlanAndPrice(plan: Plan, price: PlanPrice): PlanOrderProduct {
    return new PlanOrderProduct({
      productId: plan.id.value,
      productName: plan.name,
      productPrice: price.price.toObject(),
      duration: price.duration,
      quantity: 1,
      sku: plan.SKU
    });
  }

  constructor(props: PlanOrderProductProps) {
    super(props);
  }

  get duration(): SubscriptionDuration {
    return (this.props as PlanOrderProductProps).duration;
  }
}
