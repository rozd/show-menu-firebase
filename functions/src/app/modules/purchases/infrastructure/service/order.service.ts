import {
  FetchOrderContract,
  SaveOrderContract,
  UpdateOrderContract
} from "../../domain/repository/order.contracts";
import {OrderRepository} from "../repository/order.repository";
import {Order, OrderId} from "../../domain/entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class OrderService implements FetchOrderContract,
  SaveOrderContract,
  UpdateOrderContract
{
  constructor(
    private readonly repository: OrderRepository,
    private readonly transaction: any,
  ) {
  }

  fetchOrder(accountId: AccountId, orderId: OrderId): Promise<Order | null> {
    return this.repository.fetch(orderId, accountId, this.transaction);
  }

  saveOrder(order: Order): Promise<void> {
    return  this.repository.insert(order, order.accountId, this.transaction);
  }

  updateOrder(order: Order): Promise<void> {
    return this.repository.update(order, order.accountId, this.transaction);
  }

}
