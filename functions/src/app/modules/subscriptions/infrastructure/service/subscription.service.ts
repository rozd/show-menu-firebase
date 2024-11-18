import {
  Subscription,
  SubscriptionId
} from "../../domain/entity/subscription.entity";
import {
  FetchSubscriptionContract,
  FindSubscriptionByOrderIdContract,
  FindSubscriptionsWithExpirationTimeBeforeContract,
  SaveSubscriptionContract,
  UpdateSubscriptionsContract
} from "../../domain/repository/subscription.contracts";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {SubscriptionRepository} from "../repository/subscription.repository";
import {OrderId} from "../../../purchases/domain/entity/order.entity";

export class SubscriptionService implements
  SaveSubscriptionContract,
  FetchSubscriptionContract,
  FindSubscriptionByOrderIdContract,
  FindSubscriptionsWithExpirationTimeBeforeContract,
  UpdateSubscriptionsContract {

  constructor(
    private readonly repository: SubscriptionRepository,
    private readonly transaction: any,
  ) {
  }

  async saveSubscription(
    subscription: Subscription,
  ): Promise<void> {
    await this.repository.insert(
      subscription,
      subscription.accountId,
      this.transaction,
    );
  }

  async findSubscriptionByOrderId(
    accountId: AccountId,
    orderId: OrderId,
  ): Promise<Subscription | null> {
    const result = await this.repository.findByField("orderId", "==", orderId.value, accountId);
    return result.length ? result[0] : null;
  }

  async fetchSubscription(
    accountId: AccountId,
    subscriptionId: SubscriptionId,
  ): Promise<Subscription | null> {
    return await this.repository.fetch(
      subscriptionId,
      accountId,
      this.transaction,
    );
  }

  findSubscriptionsWithExpirationTimeBefore(
    accountId: AccountId,
    expirationTime: Date,
  ): Promise<Subscription[]> {
    return this.repository.findByField("expiresAt", "<=", expirationTime, accountId);
  }

  async updateSubscriptions(
    subscriptions: Subscription | Subscription[],
  ): Promise<void> {
    const map = (Array.isArray(subscriptions) ? subscriptions : [subscriptions])
      .reduce((acc, sub) => {
        if (acc[sub.accountId.value]) {
          acc[sub.accountId.value].push(sub);
        } else {
          acc[sub.accountId.value] = [sub];
        }
        return acc;
      }, {} as Record<string, Subscription[]>);
    for (const accountId in map) {
      await this.repository.update(
        map[accountId],
        new AccountId(accountId),
        this.transaction,
      );
    }
  }

}
