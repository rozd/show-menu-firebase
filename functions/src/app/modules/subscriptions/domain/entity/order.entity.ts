import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {CreateOrderProps, OrderProps} from "./order.props";
import {OrderEventType} from "../event/order.event-type";
import {randomUUID} from "crypto";
import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {OrderCreatedEvent} from "../event/order-created.event";
import {OrderProduct} from "../vo/order-product.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {PaymentStatusUpdate} from "./payment-status-update.entity";
import {
  OrderPaymentStatusUpdatedEvent
} from "../event/order-payment-status-updated.event";
import {
  PaymentTransaction,
  PaymentTransactionId
} from "./payment-transaction.entity";
import {OrderCompletedEvent} from "../event/order-completed.event";
import {OrderFailedEvent} from "../event/order-failed.event";
import {
  OrderStatus,
  orderStatusFromPaymentStatus
} from "../vo/order-status.enum";
import {OrderCancelledEvent} from "../event/order-cancelled.event";
import {CheckoutSession} from "./checkout-session.enitity";
import {OrderDiscount} from "../vo/order-discount.vo";
import {ShipmentInfo} from "../vo/shipment-info.vo";
import {CustomerInfo} from "../vo/customer-info.vo";

import {FiniteStateMachine} from "../../../../../lib/fsm/finite-state-machine";
import {Invoice, InvoiceId} from "./invoice.entity";
import {OrderRefundedEvent} from "../event/order-refunded.event";

export class OrderId extends EntityId {
  static create(): OrderId {
    return new OrderId(`order-${randomUUID()}`)
  }
  static maybeFromString(value?: string): OrderId | null {
    return value ? new OrderId(value) : null;
  }
}

export class Order extends AggregateRoot<OrderProps, OrderEventType> {

  static create(props: CreateOrderProps): Order {
    const order = new Order({
      id: OrderId.create(),
      props: {
        ...props,
        status: OrderStatus.created,
        transactions: [],
        updates: [],
        invoiceId: null,
      }
    });
    order.addEvent(new OrderCreatedEvent({orderId: order.id}));
    return order;
  }

  get id(): OrderId {
    return this.props.id;
  }

  get accountId(): AccountId {
    return this.props.accountId;
  }

  get customerId(): UserId {
    return this.props.customerId;
  }

  get customer(): CustomerInfo {
    return this.props.customer;
  }

  get shipment(): ShipmentInfo {
    return this.props.shipment;
  }

  get products(): OrderProduct[] {
    return this.props.lineItems;
  }

  get discounts(): OrderDiscount[] {
    return this.props.discounts;
  }

  get transactions(): PaymentTransactionId[] {
    return this.props.transactions;
  }

  // MARK: Order Status

  get status(): OrderStatus {
    return this.props.status;
  }

  // TODO: Transition from Cancelled to Completed is possible if user cancels
  //  the order and then completes the payment. This is not allowed in the current
  //  implementation of the FSM. This should be allowed.
  private fsm = new FiniteStateMachine<OrderStatus>(
    this.status, [
      {
        source: OrderStatus.created,
        target: OrderStatus.completed,
        action: () => this.addEvent(new OrderCompletedEvent({
          orderId: this.id,
          accountId: this.accountId,
          transactionId: this.transactions[0],
        }))
      },
      {
        source: OrderStatus.created,
        target: OrderStatus.failed,
        action: () => this.addEvent(new OrderFailedEvent({
          orderId: this.id,
          accountId: this.accountId,
          transactionId: this.transactions[0],
        })),
      },
      {
        source: OrderStatus.created,
        target: OrderStatus.cancelled,
        action: () => this.addEvent(new OrderCancelledEvent({
          orderId: this.id,
          accountId: this.accountId,
        }))
      },
      {
        source: OrderStatus.cancelled,
        target: OrderStatus.completed,
        action: () => this.addEvent(new OrderCompletedEvent({
          orderId: this.id,
          accountId: this.accountId,
          transactionId: this.transactions[0],
        }))
      },
      {
        source: OrderStatus.cancelled,
        target: OrderStatus.failed,
        action: () => this.addEvent(new OrderFailedEvent({
          orderId: this.id,
          accountId: this.accountId,
          transactionId: this.transactions[0],
        })),
      },
      {
        source: OrderStatus.completed,
        target: OrderStatus.refunded,
        action: () => this.addEvent(new OrderRefundedEvent({
          orderId: this.id,
          accountId: this.accountId,
        }))
      }
    ]
  );

  private updateStatus(status: OrderStatus): void {
    if (this.status === status) {
      return;
    }
    try {
      this.fsm.transition(status);
      this._props.status = status;
    } catch (e) {
      // throw new InvalidOrderStatusTransitionException(this.status, status);
    }
  }

  // MARK: Invoice

  get invoiceId(): InvoiceId | null {
    return this.props.invoiceId;
  }

  createInvoice(): Invoice {
    const invoice = Invoice.create(this);
    this._props.invoiceId = invoice.id;
    return invoice;
  }

  // MARK: Handle Payment Status

  public updateWithPaymentStatusUpdate(
    status: PaymentStatusUpdate,
    invoice: Invoice,
    session: CheckoutSession | null,
  ): {
    insert?: PaymentTransaction,
    update?: PaymentTransaction,
  } {
    if (invoice.orderId.value !== this.id.value) {
      throw new Error("Invoice does not belong to this order");
    }

    invoice.updateWithPaymentStatusUpdate(status);

    session?.updateWithPaymentStatusUpdate(status);

    this._props.updates = [...this._props.updates, status.id];
    this.addEvent(new OrderPaymentStatusUpdatedEvent({
      orderId: this.id,
      update: status,
    }));

    const transaction = PaymentTransaction.create(
      this.id,
      this.accountId,
      this.customerId,
      session?.paymentPageURL ?? null,
      status,
    );

    const existingTransactionId =
      this.transactions.find(id => id.value === status.transactionId.value);

    const newStatus = orderStatusFromPaymentStatus(transaction.status);
    this.updateStatus(newStatus);

    if (existingTransactionId) {
      return {update: transaction};
    } else {
      this._props.transactions = [...this._props.transactions, transaction.id];
      return {insert: transaction};
    }
  }

  // MARK: Cancel Purchase

  public cancelPurchase(
    session: CheckoutSession,
    invoices: Invoice[],
  ): void {
    if (session.id.value !== this.id.value) {
      throw new Error("Session does not belong to this order");
    }

    this.updateStatus(OrderStatus.cancelled);

    invoices.forEach(invoice => {
      if (invoice.orderId.value !== this.id.value) {
        throw new Error("Invoice does not belong to this order");
      }
      invoice.cancel();
    });

    this.addEvent(new OrderCancelledEvent({
      orderId: this.id,
      accountId: this.accountId,
    }));
  }

  // MARK: Validation

  public validate(): void {
    if (this.props.lineItems.length === 0) {
      throw new Error("An order must have at least one product");
    }
  }

}
