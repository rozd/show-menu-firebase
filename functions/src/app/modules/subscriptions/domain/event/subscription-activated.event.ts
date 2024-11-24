import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {SubscriptionEventType} from "./subscription.event-type";
import {SubscriptionId} from "../entity/subscription.entity";

export class SubscriptionActivatedEvent extends DomainEvent<SubscriptionEventType, SubscriptionActivatedEventProps> {
  constructor(payload: SubscriptionActivatedEventProps) {
    super("subscription.activated", payload);
  }
}

export interface SubscriptionActivatedEventProps {
  subscriptionId: SubscriptionId;
}
