import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";
import {OrderProductProps} from "../../domain/vo/order-product.vo";
import {Timestamp} from "firebase-admin/firestore";
import {OrderDiscountProps} from "../../domain/vo/order-discount.vo";
import {ShippingMethodUnion} from "../../domain/vo/shipping-method.enum";
import {PaymentStatusUnion} from "../../domain/vo/payment-status.enum";
import {CustomerInfoProps} from "../../domain/vo/customer-info.vo";
import {PaymentInfoProps} from "../../domain/vo/payment-info.vo";

export interface InvoiceModel extends ModelBase, ObjectLiteral {
  orderId: string;
  accountId: string;
  customerId: string;
  transactionId: string | null;
  status: PaymentStatusUnion;
  issueDate: Timestamp;
  dueDate: Timestamp | null;
  orderDate: Timestamp;
  customer: CustomerInfoProps,
  paymentInfo: Omit<PaymentInfoProps, "date"> & { date: Timestamp } | null,
  shipmentMethod: ShippingMethodUnion;
  shipmentAddress: string | null;
  lineItems: OrderProductProps[];
  discounts: OrderDiscountProps[];
}
