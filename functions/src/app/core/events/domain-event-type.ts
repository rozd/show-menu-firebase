import {SubscriptionEventType} from "../../modules/subscriptions/domain/event/subscription.event-type";
import {
  PlanEventType
} from "../../modules/plans/domain/event/plan.event-type";
import {
  FeatureEventType
} from "../../modules/plans/domain/event/feature.event-type";

export type DomainEventType =
  "user.registered" | "user.delete" |
  "account.created" | "account.user.added" | "account.user.removed" |
  PlanEventType |
  FeatureEventType |
  SubscriptionEventType;
