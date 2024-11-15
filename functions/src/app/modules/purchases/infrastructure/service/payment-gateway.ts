import {
  Invoice,
  InvoiceId
} from "../../../subscriptions/domain/entity/invoice.entity";
import {CheckoutSession} from "../../domain/type/checkout-session.type";

export interface PaymentGateway {
  place(invoice: Invoice): Promise<InvoiceId>;
  cancel(invoice: Invoice, cancellationReason: string): Promise<void>;
  refund(invoice: Invoice): Promise<void>;

  waitUntilCheckoutSessionCreated(invoice: Invoice): Promise<CheckoutSession>;
  fetchCheckoutSession(invoice: Invoice): Promise<CheckoutSession>;
  findPendingCheckoutSession(context: { accountId: string }): Promise<CheckoutSession[]>;
}
