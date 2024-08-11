import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {Order} from "../../domain/entity/order.entity";

export type OrderRepository = RepositoryBase<Order>
