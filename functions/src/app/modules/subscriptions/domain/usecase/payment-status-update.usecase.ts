import {
  PaymentStatusHandlerContract
} from "../repository/payment-processing.contracts";
import {
  FetchCheckoutSessionContract,
  FetchOrderContract, SaveCheckoutSessionContract,
  SaveOrderContract
} from "../repository/order.contracts";
import {
  SavePaymentStatusUpdateContract
} from "../repository/payment-status-update.contracts";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  SavePaymentTransactionContract,
  UpdatePaymentTransactionContract
} from "../repository/payment-transaction.contracts";
import {OrderEventType} from "../event/order.event-type";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {
  FetchInvoiceContract,
  SaveInvoiceContract
} from "../repository/invoice.contracts";

export class PaymentStatusUpdateUseCase {
  constructor(
    private readonly invoices: FetchInvoiceContract & SaveInvoiceContract,
    private readonly orders: SaveOrderContract & FetchOrderContract,
    private readonly sessions: FetchCheckoutSessionContract & SaveCheckoutSessionContract,
    private readonly transactions: SavePaymentTransactionContract & UpdatePaymentTransactionContract,
    private readonly updates: SavePaymentStatusUpdateContract,
    private readonly paymentProcessor: PaymentStatusHandlerContract,
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
  ) {
  }

  async execute(params: any): Promise<any> {
    const status = await this.paymentProcessor.handlePaymentStatus(params);

    const invoice = await this.invoices.fetchInvoice(status.invoiceId);
    if (invoice == null) {
      throw new NotFoundException(`Invoice not found for id: ${status.invoiceId}`);
    }

    const order = await this.orders.fetchOrder(invoice.accountId, invoice.orderId);
    if (order == null) {
      throw new NotFoundException(`Order not found for id: ${status.invoiceId}`);
    }

    const session = await this.sessions.fetchCheckoutSession(order.accountId, order.id);

    try {
      const { insert, update} = order.updateWithPaymentStatusUpdate(status, invoice, session);
      if (insert) {
        await this.transactions.savePaymentTransaction(order.accountId, order.id, insert);
      } else if (update) {
        await this.transactions.updatePaymentTransaction(order.accountId, order.id, update);
      }
      await this.orders.saveOrder(order);
      await this.invoices.saveInvoice(invoice);
      if (session) {
        await this.sessions.saveCheckoutSession(session);
      }
      await order.dispatchEvents(this.dispatcher as DomainEventDispatcher<OrderEventType>);
    } catch (e) {
      throw e;
    } finally {
      await this.updates.savePaymentStatusUpdate(order.accountId, order.id, status);
    }

  }

}
