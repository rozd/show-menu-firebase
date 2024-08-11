import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";
import {Order, OrderId} from "../entity/order.entity";

export interface InvoiceProps {
  orderId: OrderId;
  currency: string;
  amount: number;
  description: string;
}

export interface SubscriptionInvoiceProps extends InvoiceProps {
  duration: string;
}

export class Invoice extends ValueObject<InvoiceProps> {

  static fromOrder(order: Order): Invoice {
    const product = order.products[0];
    // TODO: better way to check if product is a plan
    if (product.productDetails && product.productDetails.duration) {
      return new SubscriptionInvoice({
        orderId: order.id,
        currency: product.productPrice.currency,
        amount: order.totalAmount,
        description: `Subscription to ${product.productName} for ${product.productDetails.duration}. Order #${order.id.value}.`,
        duration: product.productDetails.duration
      });
    }
    return new Invoice({
      orderId: order.id,
      currency: product.productPrice.currency,
      amount: order.totalAmount,
      description: `Order #${order.id.value}`
    });
  }

  get orderId(): OrderId {
    return this.props.orderId;
  }

  get currency(): string {
    return this.props.currency;
  }

  get amount(): number {
    return this.props.amount;
  }

  get description(): string {
    return this.props.description;
  }

  protected validate(props: InvoiceProps): void {
    if (!props.orderId) {
      throw new Error("Order ID is required");
    }
    if (!props.currency) {
      throw new Error("Currency is required");
    }
    if (!props.amount) {
      throw new Error("Amount is required");
    }
    if (!props.description) {
      throw new Error("Description is required");
    }
  }

}

export class SubscriptionInvoice extends Invoice {

  constructor(props: SubscriptionInvoiceProps) {
    super(props);
  }

  get duration(): string {
    return (this.props as SubscriptionInvoiceProps).duration;
  }

  protected validate(props: SubscriptionInvoiceProps): void {
    super.validate(props);
    if (!props.duration) {
      throw new Error("Duration is required");
    }
  }
}
