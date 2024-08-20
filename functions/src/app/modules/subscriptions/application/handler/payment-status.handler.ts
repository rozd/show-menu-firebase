import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  PaymentStatusInfrastructureEvent
} from "../../infrastructure/event/payment-status.infrastructure-event";
import {
  PaymentStatusUpdateUseCase
} from "../../domain/usecase/payment-status-update.usecase";

export class PaymentStatusHandler implements InfrastructureEventHandler<PaymentStatusInfrastructureEvent> {
  constructor(
    private readonly useCase: PaymentStatusUpdateUseCase,
  ) {
  }

  async handle(event: PaymentStatusInfrastructureEvent): Promise<void> {
    await this.useCase.execute(event.payload.params);
  }

}
