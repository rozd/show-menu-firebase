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

export class CheckExpiredSubscriptionsHandler implements InfrastructureEventHandler<CheckExpiredSubscriptionsInfrastructureEvent> {

  constructor(
    private readonly useCaseFactory: () => CheckExpiredSubscriptionsUseCase
  ) {
  }

  async handle(event: CheckExpiredSubscriptionsInfrastructureEvent): Promise<void> {
    log("Handling CheckExpiredSubscriptionsInfrastructureEvent");
    const useCase = this.useCaseFactory();
    try {
      await useCase.execute();
    } catch (e) {
      error("Error handling CheckExpiredSubscriptionsInfrastructureEvent", e);
    }
  }

}
