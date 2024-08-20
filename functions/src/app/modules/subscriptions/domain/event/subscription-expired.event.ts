import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {SubscriptionEventType} from "./subscription.event-type";
import {SubscriptionId} from "../entity/subscription.entity";

export class SubscriptionExpiredEvent extends DomainEvent<SubscriptionEventType, SubscriptionExpiredEventProps> {
  constructor(payload: SubscriptionExpiredEventProps) {
    super("subscription.expired", payload);
  }
}

export interface SubscriptionExpiredEventProps {
  subscriptionId: SubscriptionId;
}
