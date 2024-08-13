import { CheckoutSession } from "../../domain/entity/checkout-session.enitity";
import { Order } from "../../domain/entity/order.entity";
import {
  CancelOrderCheckoutContract,
  CheckoutOrderContract, PaymentStatusChangeContract
} from "../../domain/repository/payment-processing.contracts";
import {PaymentGateway} from "./payment-gateway";

/**
 * Implements a common logic for payment processing
 */
export class PaymentService implements
  CheckoutOrderContract,
  CancelOrderCheckoutContract,
  PaymentStatusChangeContract
{

  constructor(
    private readonly paymentGateway: PaymentGateway
  ) {
  }

  cancel(session: CheckoutSession, cancellationReason: string): Promise<void> {
    return this.paymentGateway.cancel(session, cancellationReason);
  }

  async checkout(order: Order): Promise<CheckoutSession> {
    const paymentURL = await this.paymentGateway.pay(order.toInvoice());
    return CheckoutSession.create({
      paymentPageURL: paymentURL,
      accountId: order.accountId,
      customerId: order.customerId,
      orderId: order.id,
    });
  }

  paymentStatusChange(params: any): Promise<void> {
    return this.paymentGateway.onPaymentStatus(params);
  }
}
