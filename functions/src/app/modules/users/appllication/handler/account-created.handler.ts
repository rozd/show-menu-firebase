import {Handler} from "../../../../../lib/ddd/commands/handler.base";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  AccountCreatedInfrastructureEvent
} from "../../../accounts/infrastructure/event/account-created.infrastructure-event";
import {
  RegisterAccountUseCase
} from "../../domain/usecase/register-account.usecase";
import {error, log} from "firebase-functions/logger";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";

export class AccountCreatedHandler extends Handler implements InfrastructureEventHandler<AccountCreatedInfrastructureEvent> {

  constructor(
    private readonly registerAccountUseCaseFactory: (transaction: any, registry: any) => RegisterAccountUseCase,
  ) {
    super();
  }

  async handle(event: AccountCreatedInfrastructureEvent): Promise<void> {
    log(`Registering account ${event.payload.accountId}`);
    try {
      return this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.registerAccountUseCaseFactory(transaction, registry);
        return await useCase.execute(
          event.payload.accountId,
        );
      });
    } catch (e) {
      error(`Error registering account: ${e}`);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }

  }

}
