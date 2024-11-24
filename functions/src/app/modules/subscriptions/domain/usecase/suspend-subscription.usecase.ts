import {InvoiceId} from "../../../purchases/domain/entity/invoice.entity";
import {
  FetchInvoiceContract
} from "../../../purchases/domain/repository/invoice.contracts";
import {
  FindSubscriptionByOrderIdContract,
  UpdateSubscriptionsContract
} from "../repository/subscription.contracts";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class SuspendSubscriptionUseCase {

  constructor(
    private readonly invoices: FetchInvoiceContract,
    private readonly subscriptions: FindSubscriptionByOrderIdContract & UpdateSubscriptionsContract,
    private readonly events: DomainEventRegistry<any>,
  ) {
  }

  async execute(invoiceId: InvoiceId, reason: string): Promise<void> {
    const invoice = await this.invoices.fetchInvoice(invoiceId);
    if (!invoice) {
      throw new NotFoundException("Invoice not found");
    }

    const subscription = await this.subscriptions.findSubscriptionByOrderId(
      invoice.accountId,
      invoice.orderId,
    )

    if (!subscription) {
      return;
    }

    subscription.suspend(reason);

    await this.subscriptions.updateSubscriptions(subscription);
    this.events.registerEvents(subscription.retrieveEvents());
  }

}
