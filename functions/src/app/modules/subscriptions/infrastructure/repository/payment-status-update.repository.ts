import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {
  PaymentStatusUpdate
} from "../../domain/entity/payment-status-update.entity";
import {OrderId} from "../../domain/entity/order.entity";
import {
  PaymentTransactionId
} from "../../domain/entity/payment-transaction.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface Context {
  accountId: AccountId;
  orderId: OrderId;
  transactionId: PaymentTransactionId;
}

export type PaymentStatusUpdateRepository =
  RepositoryBase<PaymentStatusUpdate, Context>
