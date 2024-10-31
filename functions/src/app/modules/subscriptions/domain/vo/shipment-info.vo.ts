import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";
import {ShippingMethod, ShippingMethodUnion} from "./shipping-method.enum";

export interface ShipmentInfoProps {
  method: ShippingMethodUnion;
  address: string | null;
}

export class ShipmentInfo extends ValueObject<ShipmentInfoProps>{

  get method(): ShippingMethod {
    return ShippingMethod[this.props.method];
  }

  get address(): string | null {
    return this.props.address;
  }

  protected validate(props: ShipmentInfoProps): void {
    if (!props.method) {
      throw new Error("Shipment method is required");
    }
  }

}
