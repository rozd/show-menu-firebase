import {
  Subscription,
  SubscriptionId
} from "../../domain/entity/subscription.entity";
import {
  FetchSubscriptionContract,
  SaveSubscriptionContract
} from "../../domain/repository/subscription.contracts";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class SubscriptionService implements SaveSubscriptionContract, FetchSubscriptionContract {

  constructor(
    private readonly repository: SaveSubscriptionContract & FetchSubscriptionContract
  ) {
  }

  async saveSubscription(
    accountId: AccountId,
    subscription: Subscription,
  ): Promise<void> {
    await this.repository.saveSubscription(accountId, subscription);
  }

  async fetchSubscription(
    accountId: AccountId,
    subscriptionId: SubscriptionId,
  ): Promise<Subscription | null> {
    return await this.repository.fetchSubscription(accountId, subscriptionId);
  }

}
