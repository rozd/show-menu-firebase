import {Handler} from "../../../../../lib/ddd/commands/handler.base";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  PaymentStatusAddedInfrastructureEvent
} from "../../infrastructure/event/payment-status-added-infrastructure.event";
import {
  UpdateInvoiceWithPaymentStatusUseCase
} from "../../domain/usecase/update-invoice-with-payment-status.usecase";
import {InvoiceId} from "../../domain/entity/invoice.entity";

export class PaymentStatusAddedHandler extends Handler implements InfrastructureEventHandler<PaymentStatusAddedInfrastructureEvent> {
  constructor(
    private readonly updateInvoiceUseCaseFactory: (transaction: any, registry: any) => UpdateInvoiceWithPaymentStatusUseCase,
  ) {
    super();
  }

  async handle(event: PaymentStatusAddedInfrastructureEvent): Promise<void> {
    return this.unitOfWork.perform(async (transaction, registry) => {
      const useCase = this.updateInvoiceUseCaseFactory(transaction, registry);
      return await useCase.execute(
        new InvoiceId(event.payload.invoiceId),
        event.payload.status,
      );
    });
  }

}
