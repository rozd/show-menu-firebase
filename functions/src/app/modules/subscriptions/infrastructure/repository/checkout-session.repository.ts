import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export type CheckoutSessionRepository = RepositoryBase<CheckoutSession, AccountId>
