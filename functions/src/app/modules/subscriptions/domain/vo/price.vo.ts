import {ValueObject} from "../../../../../lib/ddd/vo/todo.value-object.base";

export interface PriceProps {
  currency: string;
  amount: number;
}

export class Price extends ValueObject<PriceProps> {

  get currency(): string {
    return this.props.currency;
  }

  get amount(): number {
    return this.props.amount;
  }

  protected validate(props: PriceProps): void {
    if (!props.currency) {
      throw new Error("Currency is required");
    }
    if (props.amount < 0) {
      throw new Error("Price cannot be negative");
    }
  }
}
