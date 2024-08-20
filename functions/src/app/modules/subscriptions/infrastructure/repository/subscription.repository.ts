import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {Subscription} from "../../domain/entity/subscription.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface Context {
  accountId: AccountId;
}

export type SubscriptionRepository = RepositoryBase<Subscription, Context>
