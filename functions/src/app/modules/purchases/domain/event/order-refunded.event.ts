import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class OrderRefundedEvent extends DomainEvent<OrderEventType, any> {
  constructor(payload: OrderRefundedEventPayload) {
    super("order.refunded", payload);
  }
}

export interface OrderRefundedEventPayload {
  orderId: OrderId;
  accountId: AccountId;
}
