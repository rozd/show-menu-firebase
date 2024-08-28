import {
  Subscription,
  SubscriptionId
} from "../../domain/entity/subscription.entity";
import {
  FetchSubscriptionContract,
  SaveSubscriptionContract
} from "../../domain/repository/subscription.contracts";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {SubscriptionRepository} from "../repository/subscription.repository";

export class SubscriptionService implements SaveSubscriptionContract, FetchSubscriptionContract {

  constructor(
    private readonly repository: SubscriptionRepository
  ) {
  }

  async saveSubscription(
    subscription: Subscription,
  ): Promise<void> {
    await this.repository.insert(subscription, subscription.accountId);
  }

  async fetchSubscription(
    accountId: AccountId,
    subscriptionId: SubscriptionId,
  ): Promise<Subscription | null> {
    return await this.repository.fetch(subscriptionId, accountId);
  }

}
