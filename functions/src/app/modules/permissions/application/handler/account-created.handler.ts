import {Handler} from "../../../../../lib/ddd/commands/handler.base";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  AccountCreatedInfrastructureEvent
} from "../../../accounts/infrastructure/event/account-created.infrastructure-event";
import {error, log} from "firebase-functions/logger";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";
import {
  SetInitialAccountPermissionsUseCase
} from "../../domain/usecase/set-initial-account-permissions.usecase";

export class AccountCreatedHandler extends Handler implements InfrastructureEventHandler<AccountCreatedInfrastructureEvent> {

  constructor(
    private readonly setAccountInitialPermissionsUseCaseFactory: (transaction: any, registry: any) => SetInitialAccountPermissionsUseCase,
  ) {
    super();
  }

  async handle(event: AccountCreatedInfrastructureEvent): Promise<void> {
    log(`Setting initial permissions for account ${event.payload.accountId}`);
    try {
      return this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.setAccountInitialPermissionsUseCaseFactory(transaction, registry);
        return await useCase.execute(
          event.payload.accountId,
        );
      });
    } catch (e) {
      error(`Error setting initial permissions for account: ${e}`);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }
  }

}
