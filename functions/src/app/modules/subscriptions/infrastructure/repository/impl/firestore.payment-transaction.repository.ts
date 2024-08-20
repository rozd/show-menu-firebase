import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {
  PaymentTransaction
} from "../../../domain/entity/payment-transaction.entity";
import {PaymentTransactionModel} from "../../model/payment-transaction.model";
import {
  Context,
  PaymentTransactionRepository
} from "../payment-transaction.repository";

export class FirestorePaymentTransactionRepository
  extends FirestoreRepositoryBase<PaymentTransaction, PaymentTransactionModel, Context>
  implements PaymentTransactionRepository {

  collection(context: Context): string {
    return `accounts/${context.accountId.value}/orders/${context.orderId.value}/transactions`;
  }

}
