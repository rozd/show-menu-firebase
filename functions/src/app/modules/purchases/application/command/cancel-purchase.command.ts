import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {log} from "firebase-functions/logger";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {InvoiceId} from "../../../subscriptions/domain/entity/invoice.entity";
import {
  CancelPurchaseUseCase
} from "../../domain/usecase/cancel-purchase.usecase";

export class CancelPurchaseCommand extends Command{

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => CancelPurchaseUseCase,
  ) {
    super();
  }

  async execute(accountId: AccountId, invoiceId: InvoiceId): Promise<void> {
    log(`Cancelling Purchase for ${accountId.value} in ${invoiceId.value}`);
    try {
      return await this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(accountId, invoiceId);
      });
    } catch (e) {
      log(`Error cancelling Purchase: ${e}`);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }
  }

}
