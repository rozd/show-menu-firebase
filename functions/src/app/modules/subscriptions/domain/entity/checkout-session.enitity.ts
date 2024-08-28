import {Entity} from "../../../../../lib/ddd/entity/entity";
import {
  CheckoutSessionProps,
  CreateCheckoutSessionProps
} from "./checkout-session.props";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {OrderId} from "./order.entity";
import {CheckoutSessionStatus} from "../vo/checkout-session-status";
import {FiniteStateMachine} from "../../../../../lib/fsm/finite-state-machine";
import {PaymentStatusUpdate} from "./payment-status-update.entity";
import {error} from "firebase-functions/logger";

export class CheckoutSession extends Entity<CheckoutSessionProps> {

  static create(id: OrderId, props: CreateCheckoutSessionProps): CheckoutSession {
    return new CheckoutSession({
      id,
      props: {
        status: CheckoutSessionStatus.pending,
        orderId: id,
        invoiceId: props.invoiceId,
        accountId: props.accountId,
        customerId: props.customerId,
        paymentPageURL: props.paymentPageURL
      }
    });
  }

  constructor(props: { id: OrderId, props: CheckoutSessionProps }) {
    super(props);
  }

  get id(): OrderId {
    return this._id as OrderId;
  }

  get accountId(): AccountId {
    return this._props.accountId;
  }

  get customerId(): UserId {
    return this._props.customerId;
  }

  get paymentPageURL(): string {
    return this._props.paymentPageURL
  }

  // MARK: Status

  get status(): CheckoutSessionStatus {
    return this._props.status;
  }

  private fsm = new FiniteStateMachine<CheckoutSessionStatus>(
    this.status, [
      {
        source: CheckoutSessionStatus.pending,
        target: CheckoutSessionStatus.success,
      },
      {
        source: CheckoutSessionStatus.pending,
        target: CheckoutSessionStatus.failure,
      },
      {
        source: CheckoutSessionStatus.pending,
        target: CheckoutSessionStatus.cancelled,
      },
      {
        source: CheckoutSessionStatus.cancelled,
        target: CheckoutSessionStatus.failure,
      },
      {
        source: CheckoutSessionStatus.cancelled,
        target: CheckoutSessionStatus.success,
      },
    ]);

  setStatus(status: CheckoutSessionStatus): void {
    if (this.status === status) {
      return;
    }
    try {
      this.fsm.transition(status);
      this._props.status = status;
    } catch (e) {
      error(`Failed transition from ${this.status} to ${status}`, e);
    }
  }

  // MARK: Update with Payment Status Update

  updateWithPaymentStatusUpdate(update: PaymentStatusUpdate): void {
    switch (update.status) {
    case "paid":
      this.setStatus(CheckoutSessionStatus.success);
      break;
    case "failed":
      this.setStatus(CheckoutSessionStatus.failure);
      break;
    }
  }

  // MARK: Validation

  validate(): void {
    if (!this._props.customerId) {
      throw new Error("Customer ID is required");
    }
    if (!this._props.accountId) {
      throw new Error("Account ID is required");
    }
    if (!this._props.paymentPageURL || !this._props.paymentPageURL.length) {
      throw new Error("Payment page URL is required");
    }
  }
}
