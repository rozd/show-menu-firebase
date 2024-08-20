import {OrderProduct} from "../vo/order-product.vo";
import {OrderDiscount} from "../vo/order-discount.vo";
import {OrderStatus} from "../vo/order-status.enum";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {PaymentTransactionId} from "./payment-transaction.entity";
import {PaymentStatusUpdateId} from "./payment-status-update.entity";
import {ShipmentInfo} from "../vo/shipment-info.vo";
import {CustomerInfo} from "../vo/customer-info.vo";
import {InvoiceId} from "./invoice.entity";

export interface OrderProps {
  accountId: AccountId;
  customerId: UserId;
  lineItems: OrderProduct[];
  discounts: OrderDiscount[];
  shipment: ShipmentInfo;
  customer: CustomerInfo;
  status: OrderStatus;
  userData: Record<string, any> | null;
  transactions: PaymentTransactionId[];
  updates: PaymentStatusUpdateId[];
  invoiceId: InvoiceId | null;
}

export type CreateOrderProps = Omit<OrderProps, "status" | "updates" | "transactions" | "invoiceId">;
