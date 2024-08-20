import {PaymentStatus} from "./payment-status.enum";

export const OrderStatusValues = ["created", "cancelled", "completed", "failed"] as const;
export type OrderStatus = typeof OrderStatusValues[number];

export function isValidOrderStatus(unit: OrderStatus): boolean {
  return OrderStatusValues.includes(unit);
}

export function orderStatusFromPaymentStatus(status: PaymentStatus): OrderStatus {
  switch (status) {
  case "pending":
    return "created";
  case "paid":
    return "completed";
  case "failed":
    return "failed";
  case "refunded":
  case "cancelled":
    return "cancelled";
  }
}
