import {Entity, EntityId} from "../../../../../lib/ddd/entity/entity";
import {PaymentStatusUpdateProps} from "./payment-status-update.props";
import {randomUUID} from "crypto";
import {PaymentTransactionId} from "./payment-transaction.entity";
import {InvoiceId} from "./invoice.entity";
import {PaymentProcessor} from "../vo/payment-processor.enum";
import {PaymentInfo} from "../vo/payment-info.vo";
import {PaymentStatus} from "../vo/payment-status.enum";

export class PaymentStatusUpdateId extends EntityId {
  static create(): PaymentStatusUpdateId {
    return new PaymentStatusUpdateId(`${randomUUID()}`);
  }
}

export class PaymentStatusUpdate extends Entity<PaymentStatusUpdateProps> {

  static create(props: PaymentStatusUpdateProps): PaymentStatusUpdate {
    return new PaymentStatusUpdate({
      id: PaymentStatusUpdateId.create(),
      props: props
    });
  }

  get status(): PaymentStatus {
    return this.props.status;
  }

  get invoiceId(): InvoiceId {
    return this.props.invoiceId;
  }

  get processor(): PaymentProcessor {
    return this.props.processor;
  }

  get originTransactionId(): string {
    return this.props.originTransactionId;
  }

  private _transactionId: PaymentTransactionId | null = null;
  get transactionId(): PaymentTransactionId {
    if (!this._transactionId) {
      this._transactionId = PaymentTransactionId.transform(
        this._props.processor,
        this.props.originTransactionId,
      );
    }
    return this._transactionId;
  }

  private _paymentInfo: PaymentInfo | null = null;
  get paymentInfo(): PaymentInfo | null {
    if (!this._paymentInfo) {
      const {
        paymentMethod,
        originTransactionDate,
        paymentAmount,
        paymentCurrency
      } = this.props;
      if (paymentMethod && originTransactionDate && paymentAmount && paymentCurrency && this.transactionId) {
        this._paymentInfo = new PaymentInfo({
          method: paymentMethod,
          date: originTransactionDate,
          amount: paymentAmount,
          currency: paymentCurrency,
          transactionId: this.transactionId.value
        });
      }
    }
    return this._paymentInfo;
  }

  public validate(): void {
  }

}
