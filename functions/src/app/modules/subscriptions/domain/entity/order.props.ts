import {OrderProduct} from "../vo/order-product.vo";
import {OrderDiscount} from "../vo/order-discount.vo";
import {OrderStatus} from "../vo/order-status.enum";
import {PaymentStatus} from "../vo/payment-status.enum";

export interface OrderProps {
  customerId: string;
  accountId: string;
  products: OrderProduct[];
  discounts: OrderDiscount[];
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  userInfo: Record<string, any> | null;
}

export type CreateOrderProps = Omit<OrderProps, "status" | "paymentStatus">;
