import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";
import {OrderProductProps} from "../../domain/vo/order-product.vo";
import {OrderDiscountProps} from "../../domain/vo/order-discount.vo";
import {OrderStatus} from "../../domain/vo/order-status.enum";
import {PaymentStatus} from "../../domain/vo/payment-status.enum";

export interface OrderModel extends ModelBase, ObjectLiteral {
  customerId: string;
  accountId: string;
  products: OrderProductProps[];
  discounts: OrderDiscountProps[];
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  userInfo: Record<string, any> | null;
}
