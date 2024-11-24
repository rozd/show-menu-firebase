import {PlanId} from "../../../plans/domain/entity/plan.entity";
import {SubscriptionStatus} from "../vo/subscription-status";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../../../purchases/domain/entity/order.entity";

export interface SubscriptionProps {
  planId: PlanId;
  orderId: OrderId;
  accountId: AccountId;
  status: SubscriptionStatus;
  startedAt: Date;
  expiresAt: Date;

  suspensionReason: string | null;
  cancellationReason: string | null;
}

export type CreateSubscriptionProps = Omit<SubscriptionProps, "status" | "suspensionReason" | "cancellationReason">;
