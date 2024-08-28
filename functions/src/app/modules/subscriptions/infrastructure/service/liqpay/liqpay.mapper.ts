import {
  PaymentStatusUpdateProps
} from "../../../domain/entity/payment-status-update.props";
import {
  LiqPayPaymentStatus,
  LiqPayStatusUnion
} from "./liqpay.payment-status.response";
import {PaymentStatus} from "../../../domain/vo/payment-status.enum";
import {InvoiceId} from "../../../domain/entity/invoice.entity";
import {PaymentProcessor} from "../../../domain/vo/payment-processor.enum";

export class LiqPayMapper {

  static toPaymentStatusDetails(data: LiqPayPaymentStatus): PaymentStatusUpdateProps {
    return {
      invoiceId: new InvoiceId(data.order_id),
      status: LiqPayMapper.convertStatus(data.status),
      origin: data,
      processor: PaymentProcessor.liqpay,
      originTransactionId: `${data.transaction_id}`,
      paymentMethod: data.paytype,
      paymentAmount: data.amount,
      paymentCurrency: data.currency,
      failureCode: data.err_code || null,
      failureMessage: data.err_description || null,
      originTransactionDate: LiqPayMapper.selectLastDate([
        data.create_date,
        data.end_date,
        data.completion_date,
        data.refund_date_last,
      ]),
    };
  }

  private static convertStatus(status: LiqPayStatusUnion): PaymentStatus {
    switch (status) {
    case "subscribed":
    case "success":
      return PaymentStatus.paid;
    case "failure":
    case "error":
      return PaymentStatus.failed;
    case "reversed":
    case "unsubscribed":
      return PaymentStatus.refunded;
    default:
      return PaymentStatus.pending;
    }
  }

  private static selectLastDate(dates: (number | null)[]): Date {
    const date = dates.filter(Boolean).sort().reverse()[0];
    return date ? new Date(date) : new Date();
  }

}
