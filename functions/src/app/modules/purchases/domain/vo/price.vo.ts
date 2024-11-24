import {ValueObject} from "../../../../../lib/ddd/vo/value-object.base";
import {Currency, CurrencyProps} from "./currency.vo";

export interface PriceProps {
  currency: CurrencyProps;
  amount: number;
}

export class Price extends ValueObject<PriceProps> {

  private _currency: Currency | null = null;
  get currency(): Currency {
    if (!this._currency) {
      this._currency = new Currency(this.props.currency);
    }
    return this._currency;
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
