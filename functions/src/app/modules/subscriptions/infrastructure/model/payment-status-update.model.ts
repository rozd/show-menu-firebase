import {PaymentStatusUnion} from "../../domain/vo/payment-status.enum";
import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";
import {Timestamp} from "firebase-admin/firestore";
import {PaymentProcessorUnion} from "../../domain/vo/payment-processor.enum";
import {OrderId} from "../../domain/entity/order.entity";

export interface PaymentStatusUpdateModel extends ModelBase, ObjectLiteral {
  invoiceId: string;
  status: PaymentStatusUnion;
  origin: string;
  originTransactionId: string;
  originTransactionDate: Timestamp;
  processing: PaymentProcessorUnion;
  paymentMethod: string | null;
  paymentAmount: number | null;
  paymentCurrency: string | null;
  failureCode: string | null;
  failureMessage: string | null;
}
