import {InvoiceProps} from "./invoice.props";
import {Entity, EntityId} from "../../../../../lib/ddd/entity/entity";
import {randomUUID} from "crypto";
import {Order, OrderId} from "./order.entity";
import {PaymentAction} from "../vo/payment-action.enum";
import {PlanOrderProduct} from "../vo/plan-order-product.vo";
import {SubscriptionInfo} from "../vo/subscription-info.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {FiniteStateMachine} from "../../../../../lib/fsm/finite-state-machine";
import {error} from "firebase-functions/logger";
import {PaymentStatusUpdate} from "./payment-status-update.entity";
import {PaymentStatus} from "../vo/payment-status.enum";
import {Currency} from "../vo/currency.vo";
import {OrderProduct} from "../vo/order-product.vo";

export class InvoiceId extends EntityId {
  static create(): InvoiceId {
    return new InvoiceId(`invoice-${randomUUID()}`);
  }
}

export class Invoice extends Entity<InvoiceProps> {

  static create(order: Order): Invoice {
    return new Invoice({
      id: InvoiceId.create(),
      props: {
        orderId: order.id.value,
        accountId: order.accountId.value,
        customerId: order.customerId.value,
        issueDate: new Date(),
        status: PaymentStatus.pending,
        lineItems: order.products.map(p => p.toObject()),
        discounts: order.discounts.map(d => d.toObject()),
        orderDate: order.createdAt,
        shipment: order.shipment.toObject(),
        customer: order.customer.toObject(),
        paymentInfo: null,
        dueDate: null,
        transactionId: null
      }
    });
  }

  private _accountId: AccountId | null = null;
  get accountId(): AccountId {
    if (!this._accountId) {
      this._accountId = new AccountId(this._props.accountId);
    }
    return this._accountId;
  }

  private _orderId: OrderId | null = null;
  get orderId(): OrderId {
    if (!this._orderId) {
      this._orderId = new OrderId(this._props.orderId);
    }
    return this._orderId;
  }

  // MARK: Status

  get status(): PaymentStatus {
    return this._props.status;
  }

  private fsm = new FiniteStateMachine<PaymentStatus>(
    this.status, [
      {
        source: PaymentStatus.pending,
        target: PaymentStatus.paid,
      },
      {
        source: PaymentStatus.pending,
        target: PaymentStatus.cancelled,
      },
      {
        source: PaymentStatus.pending,
        target: PaymentStatus.failed,
      },
      {
        source: PaymentStatus.paid,
        target: PaymentStatus.refunded,
      },
    ]);

  private setStatus(status: PaymentStatus): void {
    if (this.status === status) {
      return;
    }
    try {
      this.fsm.transition(status);
      this._props.status = status;
    } catch (e) {
      error(`Failed to set status to ${status}: ${e}`);
    }
  }

  // MARK: Line Items

  private _lineItems: OrderProduct[] | null = null;
  get lineItems(): OrderProduct[] {
    if (!this._lineItems) {
      this._lineItems = this._props.lineItems.map(p => new OrderProduct(p));
    }
    return this._lineItems;
  }

  // MARK: Amount & Currency

  get amount(): number {
    return this.lineItems
      .reduce((acc, item) => acc + item.totalPrice.amount, 0);
  }

  get currency(): Currency {
    return this.lineItems[0].totalPrice.currency;
  }

  // MARK: Description

  get description(): string {
    return `Order #${this._props.orderId}`;
  }

  // MARK: Payment Action

  get paymentAction(): PaymentAction {
    const product = this._props.lineItems[0];
    if (product instanceof PlanOrderProduct) {
      return PaymentAction.subscribe;
    }
    return PaymentAction.pay;
  }

  // MARK: Subscription

  get subscription(): SubscriptionInfo | null {
    const product = this._props.lineItems[0];
    if (product instanceof PlanOrderProduct) {
      return new SubscriptionInfo({
        startDate: new Date(),
        periodicity: product.duration,
      });
    }
    return null;
  }

  // MARK: Update from Payment Status

  updateWithPaymentStatusUpdate(update: PaymentStatusUpdate): void {
    this.setStatus(update.status);
    this._props.transactionId = update.transactionId.value;
    this._props.paymentInfo = update.paymentInfo?.toObject() ?? null;
  }

  // MARK: Cancel

  cancel() {
    this.setStatus(PaymentStatus.cancelled);
  }

  // MARK: Validation

  public validate(): void {
    if (!this._props.orderId) {
      throw new Error("Order ID is required");
    }
    if (!this._props.accountId) {
      throw new Error("Account ID is required");
    }
    if (!this._props.customerId) {
      throw new Error("Customer ID is required");
    }
    if (!this._props.status) {
      throw new Error("Status is required");
    }
    if (!this._props.issueDate) {
      throw new Error("Issue date is required");
    }
    if (!this._props.lineItems || this._props.lineItems.length === 0) {
      throw new Error("Line items are required");
    }
  }

}
