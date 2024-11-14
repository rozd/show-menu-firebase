import {
  PurchaseSubscriptionUseCase
} from "../../domain/usecase/purchase-subscription.usecase";
import {error, log} from "firebase-functions/logger";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";
import {PurchaseSubscriptionProps} from "../../domain/entity/purchase.props";
import {PaymentGateway} from "../../infrastructure/service/payment-gateway";

export class PurchaseSubscriptionCommand extends Command {

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => PurchaseSubscriptionUseCase,
    private readonly payments: PaymentGateway,
  ) {
    super();
  }

  async execute(params: PurchaseSubscriptionProps): Promise<string> {
    log(`Purchasing Subscription for ${params.customerId.value} in ${params.accountId.value} with product ${params.productId.value} and price ${params.price}`);
    try {
      const invoice = await this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(params);
      });
      log(`Purchase Subscription Invoice placed: ${invoice.id.value}`);
      return invoice.id.value;
    } catch (e) {
      error(`Error purchasing Subscription: ${e}`, this.metadata);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }
  }

}

