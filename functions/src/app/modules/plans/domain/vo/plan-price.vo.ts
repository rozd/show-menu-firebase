import {
  SubscriptionDuration
} from "../../../subscriptions/domain/vo/subscription-duration.enum";
import {Price} from "../../../subscriptions/domain/vo/price.vo";

export interface PlanPrice {
  duration: SubscriptionDuration;
  price: Price;
}
