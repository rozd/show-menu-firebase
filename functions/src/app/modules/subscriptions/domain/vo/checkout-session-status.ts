import {PaymentStatus} from "./payment-status.enum";

export type CheckoutSessionStatus =
  "pending" |
  "failure" |
  "success";


export function checkoutSessionStatusFromPaymentStatus(status: PaymentStatus): CheckoutSessionStatus {
  switch (status) {
  case "paid":
    return "success";
  case "failed":
    return "failure";
  default:
    return "pending";
  }
}
