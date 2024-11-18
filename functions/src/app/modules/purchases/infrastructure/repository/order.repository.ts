import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {Order} from "../../domain/entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export type OrderRepository = RepositoryBase<Order, AccountId>
