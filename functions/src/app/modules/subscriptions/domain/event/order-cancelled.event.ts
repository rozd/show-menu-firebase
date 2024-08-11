import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";

export class OrderCancelledEvent extends DomainEvent<OrderEventType, any> {
  constructor(payload: OrderCancelledEventPayload) {
    super("subscription.order.cancelled", payload);
  }
}

export interface OrderCancelledEventPayload {
  orderId: OrderId;
}
