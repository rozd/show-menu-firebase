import {
  CheckoutSession,
  CheckoutSessionStatus
} from "../type/checkout-session.type";
import {
  FetchOrderContract,
  SaveOrderContract
} from "../repository/order.contracts";
import {FetchInvoiceContract} from "../repository/invoice.contracts";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";
import {NotFoundException} from "../../../../../lib/exceptions";

export class UpdateOrderWithCheckoutSessionUseCase {

  constructor(
    private readonly orders: FetchOrderContract & SaveOrderContract,
    private readonly invoices: FetchInvoiceContract,
    private readonly events: DomainEventRegistry<any>,
  ) {
  }

  async execute(session: CheckoutSession): Promise<void> {
    const invoice = await this.invoices.fetchInvoice(session.invoiceId);
    if (!invoice) {
      throw new NotFoundException("Invoice not found");
    }
    const order = await this.orders.fetchOrder(invoice.accountId, invoice.orderId);
    if (!order) {
      throw new NotFoundException("Order not found");
    }

    switch (session.status) {
    case CheckoutSessionStatus.success:
      order.complete(invoice.id);
      break;
    case CheckoutSessionStatus.failure:
      order.fail(invoice.id);
      break;
    case CheckoutSessionStatus.cancelled:
      order.cancel(invoice.id);
      break;
    }

    await this.orders.saveOrder(order);

    this.events.registerEvents(order.retrieveEvents());
  }

}
