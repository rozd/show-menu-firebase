import {Order, OrderId} from "../entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface SaveOrderContract {
  saveOrder(order: Order): Promise<void>;
}

export interface UpdateOrderContract {
  updateOrder(order: Order): Promise<void>;
}

export interface FetchOrderContract {
  fetchOrder(
    accountId: AccountId,
    orderId: OrderId,
  ): Promise<Order | null>;
}
