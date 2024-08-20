import {OrderStatus} from "../vo/order-status.enum";

export class InvalidOrderStatusTransitionException extends Error {
  constructor(from: OrderStatus, to: OrderStatus) {
    super(`Invalid order status transition from ${from} to ${to}`);
  }
}
