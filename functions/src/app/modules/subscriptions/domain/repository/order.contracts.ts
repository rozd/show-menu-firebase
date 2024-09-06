import {Order, OrderId} from "../entity/order.entity";
import {CheckoutSession} from "../entity/checkout-session.enitity";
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

export interface DeleteOrderContract {
  deleteOrder(
    accountId: AccountId,
    orderId: OrderId,
  ): Promise<void>;
}

export interface FetchCheckoutSessionContract {
  fetchCheckoutSession(
    accountId: AccountId,
    orderId: OrderId,
  ): Promise<CheckoutSession | null>
}

export interface SaveCheckoutSessionContract {
  saveCheckoutSession(
    session: CheckoutSession,
  ): Promise<void>
}

export interface FindPendingCheckoutSessionContract {
  findPendingCheckoutSession(
    accountId: AccountId,
  ): Promise<CheckoutSession[]>
}

export interface DeleteCheckoutSessionContract {
  deleteCheckoutSession(
    session: CheckoutSession,
  ): Promise<void>
}
