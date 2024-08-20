import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {
  PaymentStatusUpdate
} from "../../../domain/entity/payment-status-update.entity";
import {
  PaymentStatusUpdateModel
} from "../../model/payment-status-update.model";
import {
  Context,
  PaymentStatusUpdateRepository
} from "../payment-status-update.repository";

export class FirestorePaymentStatusUpdateRepository
  extends FirestoreRepositoryBase<PaymentStatusUpdate, PaymentStatusUpdateModel, Context>
  implements PaymentStatusUpdateRepository
{
  collection(context: Context): string {
    return `accounts/${context.accountId.value}/orders/${context.orderId.value}/transactions/${context.transactionId.value}/updates`;
  }

}
