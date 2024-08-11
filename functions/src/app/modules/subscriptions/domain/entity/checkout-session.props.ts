import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {CheckoutSessionStatus} from "../vo/checkout-session-status";
import {OrderId} from "./order.entity";

export interface CheckoutSessionProps {
  orderId: OrderId,
  accountId: AccountId;
  customerId: UserId;
  status: CheckoutSessionStatus;
  paymentPageURL: string;
}

export type CreateCheckoutSessionProps = Omit<CheckoutSessionProps, "status">;
