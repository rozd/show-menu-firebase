import {Invoice, SubscriptionInvoice} from "../../../domain/vo/invoice.vo";

export interface LiqPayCheckoutRequest {
  version: 3;
  public_key: string;
  action: "pay" | "subscribe";
  amount: number;
  currency: "UAH" | "USD" | "EUR";
  description: string;
  order_id: string;
  result_url: string;
  server_url: string;
  subscribe?: "1";
  subscribe_date_start?: string;
  subscribe_periodicity?: "day" | "week" | "month" | "year";
}

export function liqpayCheckoutRequestFromInvoice(
  invoice: Invoice,
  publicKey: string,
): LiqPayCheckoutRequest {
  if (invoice instanceof SubscriptionInvoice) {
    return {
      version: 3,
      public_key: publicKey,
      action: "subscribe",
      amount: invoice.amount,
      currency: invoice.currency as "UAH" | "USD" | "EUR",
      description: invoice.description,
      order_id: invoice.orderId.value,
      result_url: "",
      server_url: "https://3829-178-54-3-78.ngrok-free.app/api/v1/payment_callback",
      subscribe: "1",
      subscribe_date_start: formatDate(new Date()),
      subscribe_periodicity: formatDuration(invoice.duration),
    };
  }

  return {
    version: 3,
    public_key: publicKey,
    action: "pay",
    amount: invoice.amount,
    currency: invoice.currency as "UAH" | "USD" | "EUR",
    description: invoice.description,
    order_id: invoice.orderId.value,
    result_url: "",
    server_url: "https://3829-178-54-3-78.ngrok-free.app/api/v1/payment_callback",
  };
}

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function formatDuration(duration: string): "day" | "week" | "month" | "year" {
  switch (duration) {
  case "daily":
    return "day";
  case "weekly":
    return "week";
  case "monthly":
    return "month";
  case "yearly":
    return "year";
  }
  throw new Error("Invalid duration");
}
