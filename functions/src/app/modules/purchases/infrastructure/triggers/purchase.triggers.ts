import {
  InfrastructureEventDispatcher
} from "../../../../../lib/ddd/events/infrastructure-event-broker.contract";
import {error, log, warn} from "firebase-functions/logger";

import {
  onDocumentCreated,
  onDocumentUpdated
} from "firebase-functions/v2/firestore";
import * as liqpay from "firestore-liqpay-node-client";
import {
  mapCheckoutSessionFromLiqPayToApplication,
  mapPaymentStatusFromLiqPayToApplication
} from "../service/liqpay/liqpay.mapping";
import {
  CheckoutSessionUpdatedInfrastructureEvent
} from "../event/checkout-session-updated.infrastructure-event";
import {
  PaymentStatusAddedInfrastructureEvent
} from "../event/payment-status-added-infrastructure.event";

export default function (dispatcher: InfrastructureEventDispatcher) {
  return {
    onInvoicePaymentStatusAdded: onDocumentCreated("invoices/{invoiceId}/statuses/{statusId}", async (event) => {
      log(`Invoice payment status added: ${event.params.invoiceId}/${event.params.statusId}`);
      const invoiceId = event.params.invoiceId;
      const data = event.data;
      if (!data) {
        error("Unexpected invoice payment status data is empty", data);
        return
      }
      const model = data.data();
      const status = model.status as string;
      if (!status) {
        warn("Unexpected invoice payment status", status);
        return;
      }
      await dispatcher.dispatch(new PaymentStatusAddedInfrastructureEvent({
        invoiceId,
        status: mapPaymentStatusFromLiqPayToApplication(status),
      }));
    }),
    onCheckoutSessionUpdated: onDocumentUpdated("accounts/{accountId}/checkout-sessions/{invoiceId}", async (event) => {
      log(`Checkout session updated: ${event.params.accountId}/${event.params.invoiceId}`);
      const accountId = event.params.accountId;
      const invoiceId = event.params.invoiceId;
      const data = event.data;
      if (!data) {
        error("Unexpected checkout session data is empty", data);
        return
      }
      const oldSession = mapCheckoutSessionFromLiqPayToApplication(data.before.data() as liqpay.CheckoutSession);
      const newSession = mapCheckoutSessionFromLiqPayToApplication(data.after.data() as liqpay.CheckoutSession);
      if (newSession.status == oldSession.status) {
        return;
      }
      await dispatcher.dispatch(new CheckoutSessionUpdatedInfrastructureEvent({
        accountId,
        invoiceId,
        session: newSession,
      }));
    }),
  }
}
