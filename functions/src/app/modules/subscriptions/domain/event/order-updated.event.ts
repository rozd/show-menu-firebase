import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";

export class OrderUpdatedEvent extends DomainEvent<OrderEventType, any> {
  constructor(payload: OrderUpdatedEventPayload) {
    super("subscription.order.updated", payload);
  }
}

export interface OrderUpdatedEventPayload {
  orderId: OrderId;
}
