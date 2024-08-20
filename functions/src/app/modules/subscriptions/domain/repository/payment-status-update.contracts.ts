import {
  PaymentStatusUpdate,
  PaymentStatusUpdateId
} from "../entity/payment-status-update.entity";
import {Order, OrderId} from "../entity/order.entity";
import {PaymentTransactionId} from "../entity/payment-transaction.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface SavePaymentStatusUpdateContract {
  savePaymentStatusUpdate(
    order: Order,
    update: PaymentStatusUpdate,
  ): Promise<any>;
}

export interface FetchPaymentStatusUpdateContract {
  fetchPaymentStatusUpdate(
    id: PaymentStatusUpdateId,
    accountId: AccountId,
    orderId: OrderId,
    transactionId: PaymentTransactionId,
  ): Promise<PaymentStatusUpdate | null>;
}

export interface PaymentStatusUpdatesContract {
  fetchPaymentStatusUpdates(
    orderId: OrderId,
    transactionId: PaymentTransactionId,
  ): Promise<PaymentStatusUpdate[]>;
}

export interface FindLatestPaymentStatusUpdateContract {
  findLatestPaymentStatusUpdate(
    orderId: OrderId,
    transactionId: PaymentTransactionId,
  ): Promise<PaymentStatusUpdate | null>;
}
