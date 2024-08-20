import {Subscription, SubscriptionId} from "../entity/subscription.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface SaveSubscriptionContract {
  saveSubscription(
    accountId: AccountId,
    subscription: Subscription,
  ): Promise<void>;
}

export interface FetchSubscriptionContract {
  fetchSubscription(
    accountId: AccountId,
    subscriptionId: SubscriptionId,
  ): Promise<Subscription | null>;
}
