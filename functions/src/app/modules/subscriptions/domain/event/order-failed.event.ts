import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {OrderEventType} from "./order.event-type";
import {OrderId} from "../entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {PaymentTransactionId} from "../entity/payment-transaction.entity";

export class OrderFailedEvent extends DomainEvent<OrderEventType, any> {
  constructor(payload: OrderFailedEventPayload) {
    super("order.failed", payload);
  }
}

export interface OrderFailedEventPayload {
  orderId: OrderId;
  accountId: AccountId;
  transactionId: PaymentTransactionId;
}
