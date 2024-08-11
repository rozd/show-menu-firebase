import {Order} from "../../domain/entity/order.entity";
import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";

export interface PaymentGateway {
  checkout(order: Order): Promise<string>;
  cancel(session: CheckoutSession, cancellationReason: string): Promise<void>;
}
