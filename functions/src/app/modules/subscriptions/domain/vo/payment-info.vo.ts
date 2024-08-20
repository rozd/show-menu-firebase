import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";
import {PaymentTransactionId} from "../entity/payment-transaction.entity";

export interface PaymentInfoProps {
  method: string;
  date: Date;
  amount: number;
  currency: string;
  transactionId: string;
}

export class PaymentInfo extends ValueObject<PaymentInfoProps>{

  static maybeFrom(props: Partial<PaymentInfoProps>): PaymentInfo | null {
    if (!props.method || !props.date || !props.amount || !props.currency || !props.transactionId) {
      return null;
    }
    return new PaymentInfo(props as PaymentInfoProps);
  }

  get method(): string {
    return this.props.method;
  }

  get date(): Date {
    return this.props.date;
  }

  get amount(): number {
    return this.props.amount;
  }

  get currency(): string {
    return this.props.currency;
  }

  private _transactionId: PaymentTransactionId | null = null;
  get transactionId(): PaymentTransactionId {
    if (!this._transactionId) {
      this._transactionId = new PaymentTransactionId(this.props.transactionId);
    }
    return this._transactionId;
  }

  protected validate(props: PaymentInfoProps): void {
    if (!props.method) {
      throw new Error("Payment method is required");
    }
    if (!props.date) {
      throw new Error("Payment date is required");
    }
    if (!props.amount) {
      throw new Error("Payment amount is required");
    }
    if (!props.currency) {
      throw new Error("Payment currency is required");
    }
    if (!props.transactionId) {
      throw new Error("Payment transaction ID is required");
    }
  }

}
