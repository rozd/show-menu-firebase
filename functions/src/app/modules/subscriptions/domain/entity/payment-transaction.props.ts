import {PaymentStatus} from "../vo/payment-status.enum";
import {OrderId} from "./order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {PaymentProcessor} from "../vo/payment-processor.enum";

export interface PaymentTransactionProps {
  orderId: OrderId;
  accountId: AccountId;
  customerId: UserId;
  status: PaymentStatus;
  origin: any;
  originTransactionId: string;
  originTransactionDate: Date;
  processor: PaymentProcessor;
  paymentPageURL: string | null;
  paymentAmount: number | null;
  paymentCurrency: string | null;
  failureCode: string | null;
  failureMessage: string | null;
}

export type CreatePaymentTransactionProps = PaymentTransactionProps;

export type UpdatePaymentTransactionProps = Omit<PaymentTransactionProps, "paymentPageURL">;
