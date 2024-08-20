import {PaymentStatus} from "../vo/payment-status.enum";
import {InvoiceId} from "./invoice.entity";
import {PaymentProcessor} from "../vo/payment-processor.enum";

export interface PaymentStatusUpdateProps {
  invoiceId: InvoiceId;
  status: PaymentStatus;
  origin: any;
  originTransactionId: string;
  originTransactionDate: Date;
  processor: PaymentProcessor;
  paymentMethod: string | null;
  paymentAmount: number | null;
  paymentCurrency: string | null;
  failureCode: string | null;
  failureMessage: string | null;
}
