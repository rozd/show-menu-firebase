import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {CreateOrderProps, OrderProps} from "./order.props";
import {OrderEventType} from "../event/order.event-type";
import {randomUUID} from "crypto";
import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {OrderCreatedEvent} from "../event/order-created.event";
import {OrderProduct} from "../vo/order-product.vo";
import {Invoice} from "../vo/invoice.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";

export class OrderId extends EntityId {
  static create(): OrderId {
    return new OrderId(`order-${randomUUID()}`)
  }
}

export class Order extends AggregateRoot<OrderProps, OrderEventType> {

  static create(props: CreateOrderProps): Order {
    const order = new Order({
      id: OrderId.create(),
      props: {
        ...props,
        status: "created",
        paymentStatus: "pending",
      }
    });
    order.addEvent(new OrderCreatedEvent({orderId: order.id}));
    return order;
  }

  get id(): OrderId {
    return this.props.id;
  }

  private _accountId: AccountId | null = null;
  get accountId(): AccountId {
    if (!this._accountId) {
      this._accountId = new AccountId(this.props.accountId);
    }
    return this._accountId;
  }

  private _customerId: UserId | null = null;
  get customerId(): UserId {
    if (!this._customerId) {
      this._customerId = new UserId(this.props.customerId);
    }
    return this._customerId;
  }

  get products(): OrderProduct[] {
    return this.props.products;
  }

  get totalAmount(): number {
    // TODO: Include discounts
    return this.props.products.reduce((total, product) => total + product.totalPrice.amount, 0);
  }

  public validate(): void {
    if (this.props.products.length === 0) {
      throw new Error("An order must have at least one product");
    }
    if (this.props.status === "cancelled" && this.props.paymentStatus !== "refunded") {
      throw new Error("Cannot cancel an order that has not been refunded");
    }
  }

  public toInvoice(): Invoice {
    return Invoice.fromOrder(this);
  }
}
