import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {CheckoutSession} from "../../../domain/entity/checkout-session.enitity";
import {CheckoutSessionModel} from "../../model/checkout-session.model";
import {CheckoutSessionRepository} from "../checkout-session.repository";
import {AccountId} from "../../../../accounts/domain/entity/account.entity";

export class FirestoreCheckoutSessionRepository
  extends FirestoreRepositoryBase<CheckoutSession, CheckoutSessionModel, AccountId>
  implements CheckoutSessionRepository
{
  collection(accountId: AccountId): string {
    return `accounts/${accountId.value}/checkout-sessions`;
  }

}
