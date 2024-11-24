import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {SubscriptionEventType} from "./subscription.event-type";
import {SubscriptionId} from "../entity/subscription.entity";

export class SubscriptionCancelledEvent extends DomainEvent<SubscriptionEventType, SubscriptionCancelledEventProps> {
  constructor(payload: SubscriptionCancelledEventProps) {
    super("subscription.cancelled", payload);
  }
}

export interface SubscriptionCancelledEventProps {
  subscriptionId: SubscriptionId;
}
