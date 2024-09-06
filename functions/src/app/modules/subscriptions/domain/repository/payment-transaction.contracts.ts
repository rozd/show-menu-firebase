import {
  PaymentTransaction,
  PaymentTransactionId
} from "../entity/payment-transaction.entity";
import {OrderId} from "../entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface SavePaymentTransactionContract {
  savePaymentTransaction(
    accountId: AccountId,
    orderId: OrderId,
    transaction: PaymentTransaction,
  ): Promise<any>;
}

export interface UpdatePaymentTransactionContract {
  updatePaymentTransaction(
    accountId: AccountId,
    orderId: OrderId,
    transaction: PaymentTransaction,
  ): Promise<any>;
}

export interface FetchPaymentTransactionContract {
  fetchPaymentTransaction(
    accountId: AccountId,
    orderId: OrderId,
    transactionId: PaymentTransactionId,
  ): Promise<PaymentTransaction | null>;
}
