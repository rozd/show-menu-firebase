import { PriceContract } from "./plans.contract";

export type OrderStatus = "created" | "completed" | "cancelled" | "failed" | "refunded";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded" | "cancelled";
export type CheckoutSessionStatus = "pending" | "completed" | "expired" | "cancelled";
export type SubscriptionStatus = "active" | "expired" | "cancelled" | "suspended";

export interface PurchaseSubscriptionPayload {
  planId: string;
  price: {
    price: PriceContract;
    duration: "monthly" | "yearly";
  };
}

export interface CheckoutSessionDoc {
  status: CheckoutSessionStatus;
  orderId: string;
  invoiceId: string;
  paymentPageURL: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface OrderDoc {
  id: string;
  status: OrderStatus;
  accountId: string;
  planId: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface InvoiceDoc {
  id: string;
  status: PaymentStatus;
  orderId: string;
  accountId: string;
  createdAt?: any;
  updatedAt?: any;
}

export interface SubscriptionDoc {
  id: string;
  accountId: string;
  planId: string;
  orderId: string;
  status: SubscriptionStatus;
  startedAt?: any;
  expiresAt?: any;
  cancellationReason?: string;
  createdAt?: any;
  updatedAt?: any;
}
