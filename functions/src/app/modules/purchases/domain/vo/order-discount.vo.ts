import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";

export interface OrderDiscountProps {
  discountId: string;
}

export class OrderDiscount extends ValueObject<OrderDiscountProps> {

  private _discountId: EntityId | null = null;
  get discountId(): EntityId {
    if (!this._discountId) {
      this._discountId = new EntityId(this.props.discountId);
    }
    return this._discountId;
  }

  protected validate(props: OrderDiscountProps): void {
    if (!props.discountId) {
      throw new Error("Discount ID is required");
    }
  }
}
