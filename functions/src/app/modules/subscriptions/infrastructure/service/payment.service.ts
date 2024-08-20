import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";
import {Order} from "../../domain/entity/order.entity";
import {
  CancelOrderCheckoutContract,
  CheckoutOrderContract,
  PaymentStatusHandlerContract
} from "../../domain/repository/payment-processing.contracts";
import {PaymentGateway} from "./payment-gateway";
import {
  PaymentStatusUpdate
} from "../../domain/entity/payment-status-update.entity";
import {Invoice} from "../../domain/entity/invoice.entity";

/**
 * Implements a common logic for payment processing
 */
export class PaymentService implements
  CheckoutOrderContract,
  CancelOrderCheckoutContract,
  PaymentStatusHandlerContract
{

  constructor(
    private readonly paymentGateway: PaymentGateway
  ) {
  }

  async cancelOrder(session: CheckoutSession, cancellationReason: string): Promise<void> {
    return this.paymentGateway.cancel(session, cancellationReason);
  }

  async checkoutOrder(order: Order, invoice: Invoice): Promise<CheckoutSession> {
    const paymentURL = await this.paymentGateway.pay(invoice);
    return CheckoutSession.create(order.id, {
      orderId: order.id,
      invoiceId: invoice.id,
      accountId: order.accountId,
      customerId: order.customerId,
      paymentPageURL: paymentURL,
    });
  }

  async handlePaymentStatus(params: any): Promise<PaymentStatusUpdate> {
    const props = await this.paymentGateway.onPaymentStatus(params);
    return PaymentStatusUpdate.create(props);
  }
}
