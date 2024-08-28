import {IsNumber, IsPositive, IsString, MinLength} from "class-validator";
import {Price, PriceProps} from "../../domain/vo/price.vo";

export class PriceDTO {
  @IsString()
  @MinLength(3)
  readonly currency!: string;

  @IsNumber()
  @IsPositive()
  readonly amount!: number;

  constructor(data: Partial<PriceDTO>) {
    this.currency = data.currency!;
    this.amount = data.amount!;
  }

  toPrice(): Price {
    return new Price({
      currency: this.currency,
      amount: this.amount
    });
  }

  toPriceProps(): PriceProps {
    return {
      currency: this.currency,
      amount: this.amount
    };
  }
}
