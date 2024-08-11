import {PlanId} from "../../../plans/domain/entity/plan.entity";
import {SubscriptionStatus} from "../vo/subscription-status";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {PlanPrice} from "../../../plans/domain/vo/plan-price.vo";

export interface SubscriptionProps {
  planId: PlanId;
  status: SubscriptionStatus;
  startedAt: Date;
  expiresAt: Date;
}

export interface PurchaseSubscriptionProps {
  customerId: UserId;
  accountId: AccountId;
  productId: PlanId;
  price: PlanPrice;
  discounts: Record<string, any>;
}
