import { CheckoutSession } from "../../domain/entity/checkout-session.enitity";
import { Order } from "../../domain/entity/order.entity";
import {
  CancelOrderCheckoutContract,
  CheckoutOrderContract
} from "../../domain/repository/payment-processing.contracts";
import {PaymentGateway} from "./payment-gateway";

/**
 * Implements a common logic for payment processing
 */
export class PaymentService implements CheckoutOrderContract, CancelOrderCheckoutContract {

  constructor(
    private readonly paymentGateway: PaymentGateway
  ) {
  }

  cancel(session: CheckoutSession, cancellationReason: string): Promise<void> {
    return this.paymentGateway.cancel(session, cancellationReason);
  }

  async checkout(order: Order): Promise<CheckoutSession> {
    const paymentURL = await this.paymentGateway.checkout(order);
    return CheckoutSession.create({
      paymentPageURL: paymentURL,
      accountId: order.accountId,
      customerId: order.customerId,
      orderId: order.id,
    });
  }

}
