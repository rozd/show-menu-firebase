import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../entity/order.entity";
import {
  DeleteCheckoutSessionContract,
  FetchCheckoutSessionContract,
  FetchOrderContract,
  UpdateOrderContract
} from "../repository/order.contracts";
import {
  FindInvoicesOfOrderContract,
  SaveInvoicesContract
} from "../repository/invoice.contracts";
import {
  ConflictException,
  NotFoundException
} from "../../../../../lib/exceptions";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {OrderEventType} from "../event/order.event-type";

export class CancelPurchaseUseCase {

  constructor(
    private readonly orders: FetchOrderContract & UpdateOrderContract,
    private readonly sessions: FetchCheckoutSessionContract & DeleteCheckoutSessionContract,
    private readonly invoices: SaveInvoicesContract & FindInvoicesOfOrderContract,
    private readonly dispatchers: DomainEventDispatcher<DomainEventType>,
  ) {
  }

  async execute(accountId: AccountId, orderId: OrderId): Promise<void> {
    const order = await this.orders.fetchOrder(accountId, orderId);
    if (!order) {
      throw new NotFoundException("Order not found");
    }
    const session = await this.sessions.fetchCheckoutSession(order.accountId, order.id);
    if (!session) {
      throw new ConflictException("Checkout session not found for the order. Try to cancel the subscription.");
    }
    if (session.status !== "pending") {
      throw new ConflictException("Order is already processed. Try to cancel the subscription.");
    }

    const invoices = await this.invoices.findInvoicesOfOrder(order.id);

    order.cancelPurchase(session, invoices);

    await this.orders.updateOrder(order);
    await this.sessions.deleteCheckoutSession(session);
    await this.invoices.saveInvoices(invoices);
    await order.dispatchEvents(this.dispatchers as DomainEventDispatcher<OrderEventType>);
  }

}
