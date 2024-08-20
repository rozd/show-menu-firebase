import {
  PaymentTransaction
} from "../../domain/entity/payment-transaction.entity";
import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {OrderId} from "../../domain/entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface Context {
  accountId: AccountId;
  orderId: OrderId;
}

export type PaymentTransactionRepository = RepositoryBase<PaymentTransaction, Context>
