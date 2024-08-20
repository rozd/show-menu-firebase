import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";
import {
  PaymentStatusUpdateProps
} from "../../domain/entity/payment-status-update.props";
import {Invoice} from "../../domain/entity/invoice.entity";

export interface PaymentGateway {

  pay(invoice: Invoice): Promise<string>;
  cancel(session: CheckoutSession, cancellationReason: string): Promise<void>;
  refund(invoice: Invoice): Promise<string>;

  onPaymentStatus(params: any): Promise<PaymentStatusUpdateProps>;
}
