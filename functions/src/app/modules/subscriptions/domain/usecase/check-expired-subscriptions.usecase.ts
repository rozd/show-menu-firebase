import {
  GetAccountsIdsContract
} from "../../../accounts/domain/repository/account.contracts";
import {
  FindSubscriptionsWithExpirationTimeBeforeContract,
  UpdateSubscriptionsContract
} from "../repository/subscription.contracts";
import {addDays} from "date-fns";
import {SubscriptionStatus} from "../vo/subscription-status";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class CheckExpiredSubscriptionsUseCase {

  constructor(
    private readonly accounts: GetAccountsIdsContract,
    private readonly subscriptions: FindSubscriptionsWithExpirationTimeBeforeContract & UpdateSubscriptionsContract,
    private readonly registry: DomainEventRegistry<any>
  ) {
  }

  async execute(): Promise<void> {
    const accountIds = await this.accounts.accountIds();

    const now = new Date();
    const tomorrow = addDays(now, 1);

    const subscriptionsAboutToExpire = (await Promise.all(
      accountIds.map(accountId =>
        this.subscriptions.findSubscriptionsWithExpirationTimeBefore(accountId, tomorrow)
      )
    )).flat()
      .filter(subscription => subscription.status == SubscriptionStatus.active);

    for (const subscription of subscriptionsAboutToExpire) {
      subscription.expireIfNeeded();
    }

    await this.subscriptions.updateSubscriptions(subscriptionsAboutToExpire);

    for (const subscription of subscriptionsAboutToExpire) {
      this.registry.registerEvents(subscription.retrieveEvents());
    }
  }
}
