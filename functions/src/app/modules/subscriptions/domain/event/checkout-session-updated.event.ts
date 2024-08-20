import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";

export class CheckoutSessionUpdatedEvent extends DomainEvent<OrderEventType, any> {
  constructor(payload: CheckoutSessionUpdatedEventPayload) {
    super("order.checkout-session.updated", payload);
  }
}

export interface CheckoutSessionUpdatedEventPayload {
  orderId: OrderId;
  accountId: AccountId;
  customerId: UserId;
}
