import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";
import {InvoiceStatusUnion} from "../../domain/vo/invoice-status.enum";
import {OrderProductProps} from "../../domain/vo/order-product.vo";
import {Timestamp} from "firebase-admin/firestore";
import {OrderDiscountProps} from "../../domain/vo/order-discount.vo";
import {ShippingMethodUnion} from "../../domain/vo/shipping-method.enum";

export interface InvoiceModel extends ModelBase, ObjectLiteral {
  orderId: string;
  accountId: string;
  customerId: string;
  transactionId: string | null;
  status: InvoiceStatusUnion;
  issueDate: Timestamp;
  dueDate: Timestamp | null;
  orderDate: Timestamp;
  customerName: string;
  customerEmail: string | null;
  customerPhone: string | null;
  customerAddress: string | null;
  paymentMethod: string | null;
  paymentDate: Timestamp | null;
  paymentAmount: number | null;
  paymentCurrency: string | null;
  paymentTransactionId: string | null;
  shipmentMethod: ShippingMethodUnion;
  shipmentAddress: string | null;
  lineItems: OrderProductProps[];
  discounts: OrderDiscountProps[];
}
