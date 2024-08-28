import {OrderId} from "./order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {PaymentTransactionId} from "./payment-transaction.entity";
import {CustomerInfo} from "../vo/customer-info.vo";
import {PaymentInfo} from "../vo/payment-info.vo";
import {ShipmentInfo} from "../vo/shipment-info.vo";
import {OrderProduct} from "../vo/order-product.vo";
import {OrderDiscount} from "../vo/order-discount.vo";
import {PaymentStatus} from "../vo/payment-status.enum";

export interface InvoiceProps {
  orderId: OrderId;
  accountId: AccountId;
  customerId: UserId;
  transactionId: PaymentTransactionId | null;
  status: PaymentStatus;
  lineItems: OrderProduct[];
  discounts: OrderDiscount[];
  orderDate: Date;
  issueDate: Date;
  dueDate: Date | null;
  customer: CustomerInfo;
  paymentInfo: PaymentInfo | null;
  shipment: ShipmentInfo;
}

export type CreateInvoiceProps = Omit<InvoiceProps, "status" | "transactionId">;
