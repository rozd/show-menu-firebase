import {Order, OrderId} from "../entity/order.entity";
import {CheckoutSession} from "../entity/checkout-session.enitity";

export interface CreateOrderContract {
  create(order: Order, session: CheckoutSession): Promise<void>;
}

export interface FetchOrderContract {
  fetch(orderId: OrderId): Promise<Order | null>;
}
