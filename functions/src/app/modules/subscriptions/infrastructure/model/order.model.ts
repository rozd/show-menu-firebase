import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";
import {OrderProductProps} from "../../domain/vo/order-product.vo";
import {OrderDiscountProps} from "../../domain/vo/order-discount.vo";
import {OrderStatusUnion} from "../../domain/vo/order-status.enum";
import {ShipmentInfoProps} from "../../domain/vo/shipment-info.vo";
import {CustomerInfoProps} from "../../domain/vo/customer-info.vo";

export interface OrderModel extends ModelBase, ObjectLiteral {
  customerId: string;
  accountId: string;
  lineItems: OrderProductProps[];
  discounts: OrderDiscountProps[];
  shipment: ShipmentInfoProps;
  customer: CustomerInfoProps;
  status: OrderStatusUnion;
  userInfo: Record<string, any> | null;
  transactions: string[];
  paymentStatuses: string[];
  invoiceId: string | null;
}
