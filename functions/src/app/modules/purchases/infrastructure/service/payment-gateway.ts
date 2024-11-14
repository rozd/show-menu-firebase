import {Invoice} from "../../../subscriptions/domain/entity/invoice.entity";
import {CheckoutSession} from "../../domain/type/checkout-session.type";
import {InvoiceProps} from "../../../subscriptions/domain/entity/invoice.props";

export interface PaymentGateway {
  place(invoice: Invoice): Promise<CheckoutSession>;
  cancel(invoice: Invoice, cancellationReason: string): Promise<void>;
  refund(invoice: Invoice): Promise<void>;

  waitUntilCheckoutSessionCreated(invoice: Invoice): Promise<CheckoutSession>;
  fetchCheckoutSession(invoice: Invoice): Promise<CheckoutSession>;
  findPendingCheckoutSession(context: { accountId: string }): Promise<CheckoutSession[]>;
}
