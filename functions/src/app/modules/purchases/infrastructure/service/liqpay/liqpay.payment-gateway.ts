import {PaymentGateway} from "../payment-gateway";
import {Invoice} from "../../../../subscriptions/domain/entity/invoice.entity";
import {CheckoutSession} from "../../../domain/type/checkout-session.type";
import {FirestoreLiqPayClient} from "firestore-liqpay-node-client";
import {mapCheckoutSessionFromLiqPayToApplication} from "./liqpay.mapping";
import {Mapper} from "../../../../../../lib/ddd/mapper/mapper.interface";
import {
  InvoiceModel
} from "../../../../subscriptions/infrastructure/model/invoice.model";

export class LiqPayPaymentGateway implements PaymentGateway {

  constructor(
    private readonly client: FirestoreLiqPayClient,
    private readonly mapper: Mapper<Invoice, InvoiceModel>,
  ) {
  }

  place(invoice: Invoice): Promise<CheckoutSession> {
    const model = this.mapper.toPersistence(invoice)
    return this.client.payments.placeInvoice(model)
      .then(mapCheckoutSessionFromLiqPayToApplication)
  }

  cancel(invoice: Invoice, cancellationReason: string): Promise<void> {
    return this.client.payments.cancelCheckoutSession(invoice.id.value, invoice.props);
  }

  refund(invoice: Invoice): Promise<void> {
    throw new Error("Method not implemented.");
  }

  waitUntilCheckoutSessionCreated(invoice: Invoice): Promise<CheckoutSession> {
    return this.client.payments.waitForCheckoutSession(invoice.id.value, invoice)
      .then(mapCheckoutSessionFromLiqPayToApplication);
  }

  fetchCheckoutSession(invoice: Invoice): Promise<CheckoutSession> {
    return this.client.payments.fetchCheckoutSession(invoice.id.value)
      .then(mapCheckoutSessionFromLiqPayToApplication);
  }

  findPendingCheckoutSession(context: { accountId: string }): Promise<CheckoutSession[]> {
    return this.client.payments.findPendingCheckoutSessions(context)
      .then(sessions => sessions.map(mapCheckoutSessionFromLiqPayToApplication));
  }

}
