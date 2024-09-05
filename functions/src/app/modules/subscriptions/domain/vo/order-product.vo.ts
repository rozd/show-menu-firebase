import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {Price} from "./price.vo";
import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";

export interface OrderProductProps {
  sku: string;
  productId: EntityId;
  productName: LocalizedString;
  productPrice: Price;
  productDetails?: Record<string, any>;
  quantity: number;
}

export class OrderProduct extends ValueObject<OrderProductProps> {
  get sku(): string {
    return this.props.sku;
  }

  get productId(): EntityId {
    return this.props.productId;
  }

  get productName(): LocalizedString {
    return this.props.productName;
  }

  get productPrice(): Price {
    return this.props.productPrice;
  }

  get productDetails(): Record<string, any> | undefined {
    return this.props.productDetails;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get totalPrice(): Price {
    return new Price({
      amount: this.productPrice.amount * this.quantity,
      currency: this.productPrice.currency,
    });
  }

  protected validate(props: OrderProductProps): void {
    if (!props.sku) {
      throw new Error("SKU is required");
    }
    if (!props.productId) {
      throw new Error("Product ID is required");
    }
    if (!props.productName) {
      throw new Error("Product name is required");
    }
    if (!props.productPrice) {
      throw new Error("Product price is required");
    }
    if (props.quantity <= 0) {
      throw new Error("Quantity must be greater than 0");
    }
  }
}
