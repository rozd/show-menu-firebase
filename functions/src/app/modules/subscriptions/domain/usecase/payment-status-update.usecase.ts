import {
  PaymentStatusHandlerContract
} from "../repository/payment-processing.contracts";
import {
  FetchCheckoutSessionContract,
  FetchOrderContract,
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
    private readonly orders: SaveOrderContract & FetchOrderContract & FetchCheckoutSessionContract,
    private readonly paymentTransactions: SavePaymentTransactionContract & UpdatePaymentTransactionContract,
    private readonly paymentStatusUpdates: SavePaymentStatusUpdateContract,
    private readonly paymentProcessor: PaymentStatusHandlerContract,
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
  ) {
  }

  async execute(params: any): Promise<any> {
    const status = await this.paymentProcessor.handlePaymentStatus(params);

    const invoice = await this.invoices.fetchInvoice(status.invoiceId);
    if (invoice == null) {
      throw new NotFoundException({
        message: `Invoice not found for id: ${status.invoiceId}`
      });
    }

    const order = await this.orders.fetchOrder(invoice.accountId, invoice.orderId);
    if (order == null) {
      throw new NotFoundException({
        message: `Order not found for id: ${status.invoiceId}`
      });
    }

    const session = await this.orders.fetchCheckoutSession(order);

    try {
      const { insert, update} = order.updateWithPaymentStatusUpdate(status, invoice, session);
      if (insert) {
        await this.paymentTransactions.savePaymentTransaction(order, insert, session);
      } else if (update) {
        await this.paymentTransactions.updatePaymentTransaction(order, update, session);
      }
      await this.invoices.saveInvoice(invoice);
      await order.dispatchEvents(this.dispatcher as DomainEventDispatcher<OrderEventType>);
    } catch (e) {
      throw e;
    } finally {
      await this.paymentStatusUpdates.savePaymentStatusUpdate(order, status);
    }

  }

}
