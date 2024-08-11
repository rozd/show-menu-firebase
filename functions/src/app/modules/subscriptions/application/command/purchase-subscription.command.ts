import {
  PurchaseSubscriptionUseCase
} from "../../domain/usecase/purchase-subscription.usecase";
import {error, log} from "firebase-functions/logger";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {InternalServerErrorException} from "../../../../../lib/exceptions";
import {
  PurchaseSubscriptionProps
} from "../../domain/entity/subscription.props";

export class PurchaseSubscriptionCommand extends Command {

  constructor(
    private readonly useCase: PurchaseSubscriptionUseCase,
  ) {
    super();
  }

  async execute(params: PurchaseSubscriptionProps): Promise<string> {
    log(`Purchasing Subscription for ${params.customerId.value} in ${params.accountId.value} with product ${params.productId.value} and price ${params.price}`);
    try {
      const url = await this.useCase.execute(params);
      log(`Payment URL generated: ${url}`);
      return url;
    } catch (e) {
      error(`Error purchasing Subscription: ${e}`, this.metadata);
      throw new InternalServerErrorException({
        cause: e as any,
        metadata: this.metadata,
      });
    }
  }

}

