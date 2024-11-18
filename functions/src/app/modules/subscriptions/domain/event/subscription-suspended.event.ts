import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {SubscriptionEventType} from "./subscription.event-type";
import {SubscriptionId} from "../entity/subscription.entity";

export class SubscriptionSuspendedEvent extends DomainEvent<SubscriptionEventType, SubscriptionSuspendedEventProps> {
  constructor(payload: SubscriptionSuspendedEventProps) {
    super("subscription.suspended", payload);
  }
}

export interface SubscriptionSuspendedEventProps {
  subscriptionId: SubscriptionId;
}
