import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  PaymentStatusInfrastructureEvent
} from "../../infrastructure/event/payment-status.infrastructure-event";
import {
  PaymentStatusChangeUseCase
} from "../../domain/entity/payment-status-change.usecase";

export class PaymentStatusHandler implements InfrastructureEventHandler<PaymentStatusInfrastructureEvent> {
  constructor(
    private readonly useCase: PaymentStatusChangeUseCase,
  ) {
  }

  async handle(event: PaymentStatusInfrastructureEvent): Promise<void> {
    await this.useCase.execute(event.payload.params);
  }

}
