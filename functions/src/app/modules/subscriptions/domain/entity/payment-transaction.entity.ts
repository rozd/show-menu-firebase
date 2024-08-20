import {Entity, EntityId} from "../../../../../lib/ddd/entity/entity";
import {PaymentTransactionProps} from "./payment-transaction.props";
import {PaymentStatus} from "../vo/payment-status.enum";
import {PaymentStatusUpdate} from "./payment-status-update.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "./order.entity";
import {PaymentProcessor} from "../vo/payment-processor.enum";

export class PaymentTransactionId extends EntityId {
  static transform(processor: PaymentProcessor, originId: string): PaymentTransactionId {
    return new PaymentTransactionId(`${processor}-${originId}`);
  }
}

export class PaymentTransaction extends Entity<PaymentTransactionProps> {

  static create(
    orderId: OrderId,
    accountId: AccountId,
    customerId: UserId,
    paymentURL: string | null,
    update: PaymentStatusUpdate,
  ): PaymentTransaction {
    return new PaymentTransaction({
      id: PaymentTransactionId.transform(
        update.props.processor,
        update.props.originTransactionId,
      ),
      props: {
        orderId,
        accountId,
        customerId,
        status: update.props.status,
        processor: update.props.processor,
        paymentAmount: update.props.paymentAmount,
        paymentCurrency: update.props.paymentCurrency,
        origin: update.props.origin,
        originTransactionId: update.props.originTransactionId,
        originTransactionDate: update.props.originTransactionDate,
        failureCode: update.props.failureCode,
        failureMessage: update.props.failureMessage,
        paymentPageURL: paymentURL,
      }
    });
  }

  get id(): PaymentTransactionId {
    return this.props.id;
  }

  get status(): PaymentStatus {
    return this.props.status;
  }

  public validate(): void {

  }

}
