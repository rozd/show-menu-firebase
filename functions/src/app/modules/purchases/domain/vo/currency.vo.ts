import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";

export interface CurrencyProps {
  symbol: string | null;
  name: string;
  base: number | null;
  digits: number | null;
}

export class Currency extends ValueObject<CurrencyProps> {

  get name(): string {
    return this.props.name;
  }

  get symbol(): string | null{
    return this.props.symbol;
  }

  get base(): number | null {
    return this.props.base;
  }

  get digits(): number | null {
    return this.props.digits;
  }

  protected validate(props: CurrencyProps): void {
    if (!props.name) {
      throw new Error("Name is required");
    }
  }
}
