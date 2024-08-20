import {
  PaymentTransaction,
  PaymentTransactionId
} from "../entity/payment-transaction.entity";
import {Order} from "../entity/order.entity";
import {CheckoutSession} from "../entity/checkout-session.enitity";

export interface SavePaymentTransactionContract {
  savePaymentTransaction(
    order: Order,
    transaction: PaymentTransaction,
    session: CheckoutSession | null,
  ): Promise<any>;
}

export interface UpdatePaymentTransactionContract {
  updatePaymentTransaction(
    order: Order,
    transaction: PaymentTransaction,
    session: CheckoutSession | null,
  ): Promise<any>;
}

export interface FetchPaymentTransactionContract {
  fetchPaymentTransaction(
    order: Order,
    id: PaymentTransactionId,
  ): Promise<PaymentTransaction | null>;
}
