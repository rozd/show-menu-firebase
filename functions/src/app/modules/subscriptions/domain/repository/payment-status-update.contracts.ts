import {
  PaymentStatusUpdate,
  PaymentStatusUpdateId
} from "../entity/payment-status-update.entity";
import {OrderId} from "../entity/order.entity";
import {PaymentTransactionId} from "../entity/payment-transaction.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface SavePaymentStatusUpdateContract {
  savePaymentStatusUpdate(
    accountId: AccountId,
    orderId: OrderId,
    update: PaymentStatusUpdate,
  ): Promise<any>;
}

export interface FetchPaymentStatusUpdateContract {
  fetchPaymentStatusUpdate(
    accountId: AccountId,
    orderId: OrderId,
    transactionId: PaymentTransactionId,
    updateId: PaymentStatusUpdateId,
  ): Promise<PaymentStatusUpdate | null>;
}

export interface PaymentStatusUpdatesContract {
  fetchPaymentStatusUpdates(
    accountId: AccountId,
    orderId: OrderId,
    transactionId: PaymentTransactionId,
  ): Promise<PaymentStatusUpdate[]>;
}

export interface FindLatestPaymentStatusUpdateContract {
  findLatestPaymentStatusUpdate(
    accountId: AccountId,
    orderId: OrderId,
    transactionId: PaymentTransactionId,
  ): Promise<PaymentStatusUpdate | null>;
}
