import {
  DomainEventHandler
} from "../../../../../lib/ddd/events/domain-event-handler.contract";
import {
  ActivateSubscriptionUseCase
} from "../../domain/usecase/activate-subscription.usecase";
import {error, log} from "firebase-functions/logger";
import {OrderCompletedEvent} from "../../domain/event/order-completed.event";

export class OrderCompleteHandler implements DomainEventHandler<OrderCompletedEvent>{

  constructor(
    private readonly useCase: ActivateSubscriptionUseCase,
  ) {
  }

  async handle(event: OrderCompletedEvent): Promise<void> {
    log(`Activating subscription for ${event.payload.accountId.value} in ${event.payload.orderId.value}`);
    try {
      await this.useCase.execute(event.payload.accountId, event.payload.orderId)
    } catch (e) {
      error(`Error activating subscription: ${e}`);
      throw e;
    }
  }

}
