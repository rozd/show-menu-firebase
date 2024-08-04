import {PlanId} from "../../../plans/domain/entity/plan.entity";
import {SubscriptionStatus} from "../vo/subscription-status";

export interface SubscriptionProps {
  planId: PlanId;
  status: SubscriptionStatus;
  startedAt: Date;
  expiresAt: Date;
}
