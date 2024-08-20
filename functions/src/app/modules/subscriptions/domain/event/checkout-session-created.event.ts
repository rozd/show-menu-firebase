import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";

export class CheckoutSessionCreatedEvent extends DomainEvent<OrderEventType, any> {
  constructor(payload: CheckoutSessionCreatedEventPayload) {
    super("order.checkout-session.created", payload);
  }
}

export interface CheckoutSessionCreatedEventPayload {
  orderId: OrderId;
  accountId: AccountId;
  customerId: UserId;
}
