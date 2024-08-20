import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";
import {PaymentStatusUpdate} from "../entity/payment-status-update.entity";

export class OrderPaymentStatusUpdatedEvent extends DomainEvent<OrderEventType, any> {
  constructor(payload: OrderPaymentStatusUpdatedEventPayload) {
    super("order.paymentStatusUpdated", payload);
  }
}

export interface OrderPaymentStatusUpdatedEventPayload {
  orderId: OrderId;
  update: PaymentStatusUpdate;
}
