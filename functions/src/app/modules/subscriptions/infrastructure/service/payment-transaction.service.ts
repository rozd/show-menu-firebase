import {
  FetchPaymentTransactionContract,
  SavePaymentTransactionContract,
  UpdatePaymentTransactionContract
} from "../../domain/repository/payment-transaction.contracts";
import {OrderId} from "../../domain/entity/order.entity";
import {
  PaymentTransaction,
  PaymentTransactionId
} from "../../domain/entity/payment-transaction.entity";
import {
  PaymentTransactionRepository
} from "../repository/payment-transaction.repository";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class PaymentTransactionService implements
  SavePaymentTransactionContract,
  UpdatePaymentTransactionContract,
  FetchPaymentTransactionContract
{
  constructor(
    private readonly repository: PaymentTransactionRepository,
    private readonly transaction: any,
  ) {
  }

  savePaymentTransaction(
    accountId: AccountId,
    orderId: OrderId,
    transaction: PaymentTransaction,
  ): Promise<any> {
    return this.repository.insert(transaction, {
      accountId: accountId,
      orderId: orderId
    }, this.transaction);
  }

  updatePaymentTransaction(
    accountId: AccountId,
    orderId: OrderId,
    transaction: PaymentTransaction,
  ): Promise<any> {
    return this.repository.update(transaction, {
      accountId: accountId,
      orderId: orderId
    }, this.transaction);
  }

  fetchPaymentTransaction(
    accountId: AccountId,
    orderId: OrderId,
    id: PaymentTransactionId,
  ): Promise<PaymentTransaction | null> {
    return this.repository.fetch(id, {
      accountId: accountId,
      orderId: orderId
    }, this.transaction);
  }

}
