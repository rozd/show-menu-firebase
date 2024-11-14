import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {InvoiceId} from "../../../subscriptions/domain/entity/invoice.entity";
import {
  FetchOrderContract,
  UpdateOrderContract
} from "../../../subscriptions/domain/repository/order.contracts";
import {PaymentGateway} from "../../infrastructure/service/payment-gateway";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  FetchInvoiceContract
} from "../../../subscriptions/domain/repository/invoice.contracts";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class CancelPurchaseUseCase {

  constructor(
    private readonly orders: FetchOrderContract & UpdateOrderContract,
    private readonly invoices: FetchInvoiceContract,
    private readonly payments: PaymentGateway,
    private readonly registry: DomainEventRegistry<any>
  ) {}

  async execute(accountId: AccountId, invoiceId: InvoiceId): Promise<void> {
    const invoice = await this.invoices.fetchInvoice(invoiceId);
    if (!invoice) {
      throw new NotFoundException("Invoice not found");
    }

    const session = await this.payments.fetchCheckoutSession(invoice);
    if (!session) {
      throw new NotFoundException("Checkout session not found");
    }

    const order = await this.orders.fetchOrder(accountId, invoiceId);
    if (!order) {
      throw new NotFoundException("Order not found");
    }

    await this.payments.cancel(invoice, "User cancellation");

    order.cancel(invoiceId);

    await this.orders.updateOrder(order);
    this.registry.registerEvents(order.retrieveEvents());
  }

}
