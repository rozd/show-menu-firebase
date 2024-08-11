export const OrderStatusValues = ["created", "cancelled", "completed", "failed"] as const;
export type OrderStatus = typeof OrderStatusValues[number];

export function isValidOrderStatus(unit: OrderStatus): boolean {
  return OrderStatusValues.includes(unit);
}
