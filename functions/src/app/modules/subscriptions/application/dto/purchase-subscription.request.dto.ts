import {IsNotEmpty, IsString} from "class-validator";
import {PlanPriceDTO} from "../../../plans/application/dto/plan-price.dto";
import {PlanId} from "../../../plans/domain/entity/plan.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {
  PurchaseSubscriptionProps
} from "../../domain/entity/subscription.props";

export class PurchaseSubscriptionRequest {

  @IsString()
  readonly planId!: string;

  @IsNotEmpty()
  readonly price!: PlanPriceDTO;

  readonly customerName?: string;

  readonly customerEmail?: string;

  readonly discounts?: Record<string, any>;

  constructor(data: Partial<PurchaseSubscriptionRequest>) {
    this.planId = data.planId!;
    this.price = new PlanPriceDTO(data.price!);
    this.discounts = data.discounts;
    this.customerName = data.customerName;
    this.customerEmail = data.customerEmail;
  }

  toParams(
    customerId: UserId,
    accountId: AccountId,
  ): PurchaseSubscriptionProps {
    return {
      customerId,
      accountId,
      productId: new PlanId(this.planId),
      price: this.price.toPlanPrice(),
      discounts: this.discounts || {},
      customerName: this.customerName || null,
      customerEmail: this.customerEmail || null,
    };
  }
}
