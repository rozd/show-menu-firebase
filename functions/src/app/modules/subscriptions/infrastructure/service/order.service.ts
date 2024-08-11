import {
  CreateOrderContract,
  FetchOrderContract
} from "../../domain/repository/order.contracts";
import {OrderRepository} from "../repository/order.repository";
import {Order, OrderId} from "../../domain/entity/order.entity";
import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";
import {
  CheckoutSessionRepository
} from "../repository/checkout-session.repository";
import {
  TransactionManager
} from "../../../../core/transactions/transaction.manager";

export class OrderService implements FetchOrderContract, CreateOrderContract {
  constructor(
    private readonly orders: OrderRepository,
    private readonly sessions: CheckoutSessionRepository,
    private readonly transactions: TransactionManager,
  ) {
  }

  fetch(orderId: OrderId): Promise<Order | null> {
    return this.orders.fetch(orderId);
  }

  create(order: Order, session: CheckoutSession): Promise<void> {
    return this.transactions.transaction(async (transaction) => {
      await this.sessions.update(session);
      await this.orders.insert(order);
    });
  }
}
