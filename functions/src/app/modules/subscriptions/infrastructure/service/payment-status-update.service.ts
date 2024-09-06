import {
  FetchPaymentStatusUpdateContract,
  SavePaymentStatusUpdateContract
} from "../../domain/repository/payment-status-update.contracts";
import {OrderId} from "../../domain/entity/order.entity";
import {
  PaymentStatusUpdate,
  PaymentStatusUpdateId
} from "../../domain/entity/payment-status-update.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {
  PaymentTransactionId
} from "../../domain/entity/payment-transaction.entity";
import {
  PaymentStatusUpdateRepository
} from "../repository/payment-status-update.repository";

export class PaymentStatusUpdateService implements
  SavePaymentStatusUpdateContract,
  FetchPaymentStatusUpdateContract
{
  constructor(
    private readonly repository: PaymentStatusUpdateRepository,
    private readonly transaction: any,
  ) {
  }

  fetchPaymentStatusUpdate(
    accountId: AccountId,
    orderId: OrderId,
    transactionId: PaymentTransactionId,
    updateId: PaymentStatusUpdateId,
  ): Promise<PaymentStatusUpdate | null> {
    return this.repository.fetch(updateId, {
      accountId: accountId,
      orderId: orderId,
      transactionId: transactionId,
    }, this.transaction);
  }

  savePaymentStatusUpdate(
    accountId: AccountId,
    orderId: OrderId,
    update: PaymentStatusUpdate,
  ): Promise<any> {
    return this.repository.insert(update, {
      accountId: accountId,
      orderId: orderId,
      transactionId: update.transactionId,
    }, this.transaction);
  }

}
