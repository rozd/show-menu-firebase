import {InvoiceId} from "../../../subscriptions/domain/entity/invoice.entity";

export enum CheckoutSessionStatus {
  pending = "pending",
  cancelled = "cancelled",
  success = "success",
  failure = "failure",
}

export interface CheckoutSession {
  invoiceId: InvoiceId;
  status: CheckoutSessionStatus;
  paymentPageURL: string | null;
  transactionId: string | null;
  error: {
    code: string;
    message: string | null;
    details: string | null;
  } | null;
  createdAt: Date;
  updatedAt: Date;
}
