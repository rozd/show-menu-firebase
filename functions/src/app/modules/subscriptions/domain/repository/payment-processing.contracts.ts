import {Order} from "../entity/order.entity";
import {CheckoutSession} from "../entity/checkout-session.enitity";
import {PaymentStatusUpdate} from "../entity/payment-status-update.entity";
import {Invoice} from "../entity/invoice.entity";

export interface CheckoutOrderContract {
  checkoutOrder(
    order: Order,
    invoice: Invoice,
  ): Promise<CheckoutSession>;
}

export interface CancelOrderCheckoutContract {
  cancelOrder(session: CheckoutSession, cancellationReason: string): Promise<void>;
}

export interface PaymentStatusHandlerContract {
  handlePaymentStatus(params: any): Promise<PaymentStatusUpdate>;
}
