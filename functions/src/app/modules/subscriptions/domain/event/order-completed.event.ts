import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {PaymentTransactionId} from "../entity/payment-transaction.entity";

export class OrderCompletedEvent extends DomainEvent<OrderEventType, OrderCompletedEventPayload> {
  constructor(payload: OrderCompletedEventPayload) {
    super("order.completed", payload);
  }
}

export interface OrderCompletedEventPayload {
  orderId: OrderId;
  accountId: AccountId;
  transactionId: PaymentTransactionId;
}
