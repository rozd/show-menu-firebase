import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";
import {PaymentStatusUnion} from "../../domain/vo/payment-status.enum";
import {Timestamp} from "firebase-admin/firestore";
import {PaymentProcessorUnion} from "../../domain/vo/payment-processor.enum";

export interface PaymentTransactionModel extends ModelBase, ObjectLiteral {
  orderId: string;
  accountId: string;
  customerId: string;
  status: PaymentStatusUnion;
  origin: string;
  originTransactionId: string;
  originTransactionDate: Timestamp;
  processor: PaymentProcessorUnion;
  paymentPageURL: string | null;
  paymentAmount: number | null;
  paymentCurrency: string | null;
  failureCode: string | null;
  failureMessage: string | null;
}
