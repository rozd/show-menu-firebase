import {Invoice} from "../../../domain/entity/invoice.entity";
import {baseUrl} from "../../../../../core/config";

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

  const subscription = invoice.subscription;

  return {
    order_id: invoice.id.value,
    public_key: publicKey,
    action: invoice.paymentAction,
    amount: invoice.amount,
    currency: invoice.currency.name as "UAH" | "USD" | "EUR",
    description: invoice.description,
    result_url: "",
    server_url: `${baseUrl}/api/v1/payment_callback`,
    ...(subscription && {
      subscribe: "1",
      subscribe_date_start: formatDate(new Date()),
      subscribe_periodicity: formatDuration(subscription.periodicity),
    }),
    version: 3,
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
