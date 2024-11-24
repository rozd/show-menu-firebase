import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {Subscription} from "../../domain/entity/subscription.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export type SubscriptionRepository = RepositoryBase<Subscription, AccountId>
