import {PaymentStatus} from "./payment-status.enum";

export enum OrderStatus {
  created = "created",
  cancelled = "cancelled",
  completed = "completed",
  refunded = "refunded",
  failed = "failed",
}

export type OrderStatusUnion = keyof typeof OrderStatus;

export function orderStatusFromPaymentStatus(status: PaymentStatus): OrderStatus {
  switch (status) {
  case PaymentStatus.pending:
    return OrderStatus.created;
  case PaymentStatus.paid:
    return OrderStatus.completed;
  case PaymentStatus.failed:
    return OrderStatus.failed;
  case PaymentStatus.refunded:
    return OrderStatus.refunded;
  case PaymentStatus.cancelled:
    return OrderStatus.cancelled;
  }
}
