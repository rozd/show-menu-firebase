import {IsNumber, IsPositive, IsString, MinLength} from "class-validator";
import {PriceProps} from "../../subscriptions/domain/vo/price.vo";

export class PriceDTO {
  @IsString()
  @MinLength(3)
  readonly currencyName!: string;

  readonly currencySymbol?: string;

  readonly currencyBase?: number;

  readonly currencyDigits?: number;

  @IsNumber()
  @IsPositive()
  readonly amount!: number;

  constructor(data: Partial<PriceDTO>) {
    this.currencyName = data.currencyName!;
    this.currencySymbol = data.currencySymbol;
    this.currencyBase = data.currencyBase;
    this.currencyDigits = data.currencyDigits;
    this.amount = data.amount!;
  }

  toPriceProps(): PriceProps {
    return {
      currency: {
        name: this.currencyName,
        symbol: this.currencySymbol ?? null,
        base: this.currencyBase ?? null,
        digits: this.currencyDigits ?? null
      },
      amount: this.amount
    };
  }
}
