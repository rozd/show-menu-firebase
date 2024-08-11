import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {SubscriptionEventType} from "./subscription.event-type";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {CheckoutSessionId} from "../entity/checkout-session.enitity";

export class CheckoutSessionUpdatedEvent extends DomainEvent<SubscriptionEventType, any> {
  constructor(payload: CheckoutSessionUpdatedEventPayload) {
    super("subscription.checkout-session.updated", payload);
  }
}

export interface CheckoutSessionUpdatedEventPayload {
  sessionId: CheckoutSessionId;
  accountId: AccountId;
  customerId: UserId;
}
