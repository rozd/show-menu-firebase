import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {SubscriptionEventType} from "./subscription.event-type";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {CheckoutSessionId} from "../entity/checkout-session.enitity";

export class CheckoutSessionCreatedEvent extends DomainEvent<SubscriptionEventType, any> {
  constructor(payload: CheckoutSessionCreatedEventPayload) {
    super("subscription.checkout-session.created", payload);
  }
}

export interface CheckoutSessionCreatedEventPayload {
  sessionId: CheckoutSessionId;
  accountId: AccountId;
  customerId: UserId;
}
