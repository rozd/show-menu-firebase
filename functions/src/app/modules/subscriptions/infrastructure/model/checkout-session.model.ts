import {
  CheckoutSessionStatusUnion
} from "../../domain/vo/checkout-session-status";
import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";

export interface CheckoutSessionModel extends ModelBase, ObjectLiteral {
  orderId: string,
  invoiceId: string;
  accountId: string;
  customerId: string;
  status: CheckoutSessionStatusUnion;
  paymentPageURL: string;
}
