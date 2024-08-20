import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {Subscription} from "../../../domain/entity/subscription.entity";
import {SubscriptionModel} from "../../model/subscription.model";
import {Context, SubscriptionRepository} from "../subscription.repository";

export class FirebaseSubscriptionRepository
  extends FirestoreRepositoryBase<Subscription, SubscriptionModel, Context>
  implements SubscriptionRepository {

  collection(context: Context): string {
    return `accounts/${context.accountId.value}/subscriptions`;
  }
}
