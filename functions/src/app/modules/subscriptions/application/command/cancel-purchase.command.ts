import {
  CancelPurchaseUseCase
} from "../../domain/usecase/cancel-purchase.usecase";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../../domain/entity/order.entity";
import {log} from "firebase-functions/logger";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";
import {Command} from "../../../../../lib/ddd/commands/command.base";

export class CancelPurchaseCommand extends Command{

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => CancelPurchaseUseCase,
  ) {
    super();
  }

  async execute(accountId: AccountId, orderId: OrderId): Promise<void> {
    log(`Cancelling Purchase for ${accountId.value} in ${orderId.value}`);
    try {
      return await this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(accountId, orderId);
      });
    } catch (e) {
      log(`Error cancelling Purchase: ${e}`);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }
  }

}
