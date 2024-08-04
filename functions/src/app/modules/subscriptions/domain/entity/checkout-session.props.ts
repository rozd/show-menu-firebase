import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {CheckoutSessionStatus} from "../vo/checkout-session-status";

export interface CheckoutSessionProps {
  accountId: AccountId;
  payerId: UserId;
  status: CheckoutSessionStatus;
  paymentPageURL: string | null;
}
