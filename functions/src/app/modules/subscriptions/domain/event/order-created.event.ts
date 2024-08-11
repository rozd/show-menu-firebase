import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";

export class OrderCreatedEvent extends DomainEvent<OrderEventType, any> {
  constructor(payload: OrderCreatedEventPayload) {
    super("subscription.order.created", payload);
  }
}

export interface OrderCreatedEventPayload {
  orderId: OrderId;
}
