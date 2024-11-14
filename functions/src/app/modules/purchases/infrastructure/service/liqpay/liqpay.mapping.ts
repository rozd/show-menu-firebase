import * as liqpay from "firestore-liqpay-node-client";
import {
  CheckoutSession,
  CheckoutSessionStatus
} from "../../../domain/type/checkout-session.type";
import {
  InvoiceId
} from "../../../../subscriptions/domain/entity/invoice.entity";

export function mapCheckoutSessionFromLiqPayToApplication(
  session: liqpay.CheckoutSession,
): CheckoutSession {
  return {
    status: mapCheckoutSessionStatusFromLiqPayToApplication(session.status),
    paymentPageURL: session.paymentPageURL,
    invoiceId: new InvoiceId(session.invoiceId),
    transactionId: session.transactionId,
    error: session.error,
    createdAt: session.createdAt,
    updatedAt: session.updatedAt,
  }
}

export function mapCheckoutSessionStatusFromLiqPayToApplication(
  status: "pending" | "cancelled" | "success" | "failure",
): CheckoutSessionStatus {
  switch (status) {
  case "pending":
    return CheckoutSessionStatus.pending;
  case "cancelled":
    return CheckoutSessionStatus.cancelled;
  case "success":
    return CheckoutSessionStatus.success;
  case "failure":
    return CheckoutSessionStatus.failure;
  }
}
