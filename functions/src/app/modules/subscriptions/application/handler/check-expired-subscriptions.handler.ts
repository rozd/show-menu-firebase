import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  CheckExpiredSubscriptionsInfrastructureEvent
} from "../../infrastructure/event/check-expired-subscriptions.infrastructure-event";
import {
  CheckExpiredSubscriptionsUseCase
} from "../../domain/usecase/check-expired-subscriptions.usecase";
import {error, log} from "firebase-functions/logger";
import {Handler} from "../../../../../lib/ddd/commands/handler.base";

export class CheckExpiredSubscriptionsHandler extends Handler implements InfrastructureEventHandler<CheckExpiredSubscriptionsInfrastructureEvent> {

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => CheckExpiredSubscriptionsUseCase
  ) {
    super();
  }

  async handle(event: CheckExpiredSubscriptionsInfrastructureEvent): Promise<void> {
    log("Handling CheckExpiredSubscriptionsInfrastructureEvent");
    try {
      return this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute();
      });
    } catch (e) {
      error("Error handling CheckExpiredSubscriptionsInfrastructureEvent", e);
    }
  }

}
