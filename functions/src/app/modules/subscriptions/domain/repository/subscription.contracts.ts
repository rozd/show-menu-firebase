import {Subscription, SubscriptionId} from "../entity/subscription.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../../../purchases/domain/entity/order.entity";

export interface SaveSubscriptionContract {
  saveSubscription(
    subscription: Subscription,
  ): Promise<void>;
}

export interface FetchSubscriptionContract {
  fetchSubscription(
    accountId: AccountId,
    subscriptionId: SubscriptionId,
  ): Promise<Subscription | null>;
}

export interface FindSubscriptionByOrderIdContract {
  findSubscriptionByOrderId(
    accountId: AccountId,
    orderId: OrderId,
  ): Promise<Subscription | null>;
}

export interface FindSubscriptionsWithExpirationTimeBeforeContract {

  findSubscriptionsWithExpirationTimeBefore(
    accountId: AccountId,
    expirationTime: Date,
  ): Promise<Subscription[]>

}

export interface UpdateSubscriptionsContract {

    updateSubscriptions(
      subscriptions: Subscription | Subscription[],
    ): Promise<void>
}
