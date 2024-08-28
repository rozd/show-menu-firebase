import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {Subscription} from "../../../domain/entity/subscription.entity";
import {SubscriptionModel} from "../../model/subscription.model";
import {SubscriptionRepository} from "../subscription.repository";
import {AccountId} from "../../../../accounts/domain/entity/account.entity";

export class FirestoreSubscriptionRepository
  extends FirestoreRepositoryBase<Subscription, SubscriptionModel, AccountId>
  implements SubscriptionRepository {

  collection(accountId: AccountId): string {
    return `accounts/${accountId.value}/subscriptions`;
  }
}
