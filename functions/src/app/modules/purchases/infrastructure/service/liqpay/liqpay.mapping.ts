import * as liqpay from "firestore-liqpay-node-client";
import {
  CheckoutSession,
  CheckoutSessionStatus
} from "../../../domain/type/checkout-session.type";
import {
  InvoiceId
} from "../../../domain/entity/invoice.entity";
import {PaymentStatus} from "../../../domain/vo/payment-status.enum";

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

export function mapPaymentStatusFromLiqPayToApplication(
  status: string,
): PaymentStatus {
  switch (status as LiqPayStatusUnion) {
  case "success":
  case "subscribed":
    return PaymentStatus.paid;
  case "error":
  case "failure":
    return PaymentStatus.failed;
  case "reversed":
    return PaymentStatus.refunded;
  case "unsubscribed":
    return PaymentStatus.cancelled;
  default:
    return PaymentStatus.pending;
  }
}

enum LiqPayStatusEnum {
  error = "error",
  failure = "failure",
  reversed = "reversed",
  subscribed = "subscribed",
  success = "success",
  unsubscribed = "unsubscribed",
  three_domains_verify = "3ds_verify",
  captcha_verify = "captcha_verify",
  cvv_verify = "cvv_verify",
  ivr_verify = "ivr_verify",
  otp_verify = "otp_verify",
  password_verify = "password_verify",
  phone_verify = "phone_verify",
  pin_verify = "pin_verify",
  receiver_verify = "receiver_verify",
  sender_verify = "sender_verify",
  senderapp_verify = "senderapp_verify",
  wait_qr = "wait_qr",
  wait_sender = "wait_sender",
  cash_wait = "cash_wait",
  hold_wait = "hold_wait",
  invoice_wait = "invoice_wait",
  prepared = "prepared",
  processing = "processing",
  wait_accept = "wait_accept",
  wait_card = "wait_card",
  wait_compensation = "wait_compensation",
  wait_lc = "wait_lc",
  wait_reserve = "wait_reserve",
  wait_secure = "wait_secure",
}

type LiqPayStatusUnion = keyof typeof LiqPayStatusEnum;
