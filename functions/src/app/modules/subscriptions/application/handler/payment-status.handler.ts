import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  PaymentStatusInfrastructureEvent
} from "../../infrastructure/event/payment-status.infrastructure-event";
import {
  PaymentStatusUpdateUseCase
} from "../../domain/usecase/payment-status-update.usecase";
import {Handler} from "../../../../../lib/ddd/commands/handler.base";

export class PaymentStatusHandler extends Handler implements InfrastructureEventHandler<PaymentStatusInfrastructureEvent> {
  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => PaymentStatusUpdateUseCase,
  ) {
    super();
  }

  async handle(event: PaymentStatusInfrastructureEvent): Promise<void> {
    return this.unitOfWork.perform(async (transaction, registry) => {
      const useCase = this.useCaseFactory(transaction, registry);
      await useCase.execute(event.payload.params);
    });
  }

}
