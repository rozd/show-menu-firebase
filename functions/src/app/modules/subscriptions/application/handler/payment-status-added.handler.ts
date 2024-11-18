import {Handler} from "../../../../../lib/ddd/commands/handler.base";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  PaymentStatusAddedInfrastructureEvent
} from "../../../purchases/infrastructure/event/payment-status-added-infrastructure.event";
import {InvoiceId} from "../../../purchases/domain/entity/invoice.entity";
import {
  ActivateSubscriptionUseCase
} from "../../domain/usecase/activate-subscription.usecase";
import {
  SuspendSubscriptionUseCase
} from "../../domain/usecase/suspend-subscription.usecase";
import {
  CancelSubscriptionUseCase
} from "../../domain/usecase/cancel-subscription.usecase";
import {PaymentStatus} from "../../../purchases/domain/vo/payment-status.enum";

export class PaymentStatusAddedHandler extends Handler implements InfrastructureEventHandler<PaymentStatusAddedInfrastructureEvent> {
  constructor(
    private readonly activateSubscriptionUseCaseFactory: (transaction: any, registry: any) => ActivateSubscriptionUseCase,
    private readonly suspendSubscriptionUseCaseFactory: (transaction: any, registry: any) => SuspendSubscriptionUseCase,
    private readonly cancelSubscriptionUseCaseFactory: (transaction: any, registry: any) => CancelSubscriptionUseCase,
  ) {
    super();
  }

  async handle(event: PaymentStatusAddedInfrastructureEvent): Promise<void> {

    switch (event.payload.status) {
    case PaymentStatus.paid:
      return this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.activateSubscriptionUseCaseFactory(transaction, registry);
        return await useCase.execute(
          new InvoiceId(event.payload.invoiceId),
        );
      });
    case PaymentStatus.failed:
      return this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.suspendSubscriptionUseCaseFactory(transaction, registry);
        return await useCase.execute(
          new InvoiceId(event.payload.invoiceId),
          "Payment failed",
        );
      });
    case PaymentStatus.refunded:
    case PaymentStatus.cancelled:
      return this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.cancelSubscriptionUseCaseFactory(transaction, registry);
        return await useCase.execute(
          new InvoiceId(event.payload.invoiceId),
          `Payment ${event.payload.status}`,
        );
      });
    }
  }

}
