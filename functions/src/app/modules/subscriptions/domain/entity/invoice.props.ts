import {CustomerInfoProps} from "../vo/customer-info.vo";
import {PaymentInfoProps} from "../vo/payment-info.vo";
import {ShipmentInfoProps} from "../vo/shipment-info.vo";
import {OrderProductProps} from "../vo/order-product.vo";
import {OrderDiscountProps} from "../vo/order-discount.vo";
import {PaymentStatus} from "../vo/payment-status.enum";

export interface InvoiceProps {
  orderId: string;
  accountId: string;
  customerId: string;
  transactionId: string | null;
  status: PaymentStatus;
  lineItems: OrderProductProps[];
  discounts: OrderDiscountProps[];
  orderDate: Date;
  issueDate: Date;
  dueDate: Date | null;
  customer: CustomerInfoProps;
  paymentInfo: PaymentInfoProps | null;
  shipment: ShipmentInfoProps;
}

export type CreateInvoiceProps = Omit<InvoiceProps, "status" | "transactionId">;
