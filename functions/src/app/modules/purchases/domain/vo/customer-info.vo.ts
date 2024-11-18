import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";

export interface CustomerInfoProps {
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
}

export class CustomerInfo extends ValueObject<CustomerInfoProps>{

  static maybeFrom(props: Partial<CustomerInfoProps>): CustomerInfo | null {
    if (!props.name || !props.email) {
      return null;
    }
    return new CustomerInfo(props as CustomerInfoProps);
  }

  get name(): string {
    return this.props.name;
  }

  get email(): string | null {
    return this.props.email;
  }

  get phone(): string | null {
    return this.props.phone;
  }

  get address(): string | null {
    return this.props.address;
  }

  protected validate(props: CustomerInfoProps): void {

  }

}
