import {
  DomainEventHandler
} from "../../../../../lib/ddd/events/domain-event-handler.contract";
import {
  ActivateSubscriptionUseCase
} from "../../../subscriptions/domain/usecase/activate-subscription.usecase";
import {error, log} from "firebase-functions/logger";
import {OrderCompletedEvent} from "../../domain/event/order-completed.event";
import {Handler} from "../../../../../lib/ddd/commands/handler.base";

export class OrderCompleteHandler extends Handler implements DomainEventHandler<OrderCompletedEvent>{

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => ActivateSubscriptionUseCase,
  ) {
    super();
  }

  async handle(event: OrderCompletedEvent): Promise<void> {
    log(`Activating subscription for ${event.payload.accountId.value} in ${event.payload.orderId.value}`);
    try {
      return await this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return useCase.execute(event.payload.accountId, event.payload.orderId);
      });
    } catch (e) {
      error(`Error activating subscription: ${e}`);
      throw e;
    }
  }

}
