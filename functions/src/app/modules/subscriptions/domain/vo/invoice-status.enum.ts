import {PaymentStatus} from "./payment-status.enum";

export enum InvoiceStatus {
  pending = "pending",
  paid = "paid",
  cancelled = "cancelled",
  refunded = "refunded",
  failed = "failed",
}

export type InvoiceStatusUnion = keyof typeof InvoiceStatus;

export function invoiceStatusFromPaymentStatus(status: PaymentStatus): InvoiceStatus {
  switch (status) {
  case "pending":
    return InvoiceStatus.pending;
  case "paid":
    return InvoiceStatus.paid;
  case "failed":
    return InvoiceStatus.failed;
  case "refunded":
    return InvoiceStatus.refunded;
  case "cancelled":
    return InvoiceStatus.cancelled;
  }
}
