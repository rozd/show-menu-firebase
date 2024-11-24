import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {PlanId} from "../../../plans/domain/entity/plan.entity";
import {PlanPrice} from "../../../plans/domain/vo/plan-price.vo";

export interface PurchaseSubscriptionProps {
  customerId: UserId;
  accountId: AccountId;
  productId: PlanId;
  price: PlanPrice;
  discounts: Record<string, any>;
}
