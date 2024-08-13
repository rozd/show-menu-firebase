import {Order} from "../entity/order.entity";
import {CheckoutSession} from "../entity/checkout-session.enitity";

export interface CheckoutOrderContract {
  checkout(order: Order): Promise<CheckoutSession>;
}

export interface CancelOrderCheckoutContract {
  cancel(session: CheckoutSession, cancellationReason: string): Promise<void>;
}

export interface PaymentStatusChangeContract {
  paymentStatusChange(params: any): Promise<void>;
}
