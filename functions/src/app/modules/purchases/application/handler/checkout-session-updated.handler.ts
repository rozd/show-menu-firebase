import {Handler} from "../../../../../lib/ddd/commands/handler.base";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  UpdateOrderWithCheckoutSessionUseCase
} from "../../domain/usecase/update-order-with-checkout-session.usecase";
import {
  CheckoutSessionUpdatedInfrastructureEvent
} from "../../infrastructure/event/checkout-session-updated.infrastructure-event";

export class CheckoutSessionUpdatedHandler extends Handler implements InfrastructureEventHandler<CheckoutSessionUpdatedInfrastructureEvent> {
  constructor(
    private readonly updateOrderUseCaseFactory: (transaction: any, registry: any) => UpdateOrderWithCheckoutSessionUseCase,
  ) {
    super();
  }

  async handle(event: CheckoutSessionUpdatedInfrastructureEvent): Promise<void> {
    return this.unitOfWork.perform(async (transaction, registry) => {
      const useCase = this.updateOrderUseCaseFactory(transaction, registry);
      return await useCase.execute(event.payload.session);
    });
  }

}
