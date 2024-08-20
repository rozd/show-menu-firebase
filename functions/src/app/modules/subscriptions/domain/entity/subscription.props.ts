import {PlanId} from "../../../plans/domain/entity/plan.entity";
import {SubscriptionStatus} from "../vo/subscription-status";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {PlanPrice} from "../../../plans/domain/vo/plan-price.vo";
import {OrderId} from "./order.entity";

export interface SubscriptionProps {
  planId: PlanId;
  orderId: OrderId;
  accountId: AccountId;
  status: SubscriptionStatus;
  startedAt: Date;
  expiresAt: Date;
}

export type CreateSubscriptionProps = Omit<SubscriptionProps, "status">;

export interface PurchaseSubscriptionProps {
  customerId: UserId;
  accountId: AccountId;
  productId: PlanId;
  price: PlanPrice;
  discounts: Record<string, any>;
  customerName: string | null;
  customerEmail: string | null;
}
