import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";
import {Invoice} from "../../domain/vo/invoice.vo";

export interface PaymentGateway {

  pay(invoice: Invoice): Promise<string>;
  cancel(session: CheckoutSession, cancellationReason: string): Promise<void>;
  refund(invoice: Invoice): Promise<string>;

  onPaymentStatus(params: any): Promise<void>;
}
