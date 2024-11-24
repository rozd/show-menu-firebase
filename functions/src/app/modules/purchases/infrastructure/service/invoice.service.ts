import {Invoice, InvoiceId} from "../../domain/entity/invoice.entity";
import {OrderId} from "../../domain/entity/order.entity";
import {
  FetchInvoiceContract,
  FindInvoicesOfOrderContract,
  SaveInvoiceContract,
  SaveInvoicesContract
} from "../../domain/repository/invoice.contracts";
import {InvoiceRepository} from "../repository/invoice.repository";

export class InvoiceService implements FetchInvoiceContract, SaveInvoiceContract, SaveInvoicesContract, FindInvoicesOfOrderContract {
  constructor(
    private readonly repository: InvoiceRepository,
    private readonly transaction: any,
  ) {
  }

  saveInvoice(invoice: Invoice): Promise<void> {
    return this.repository.update(invoice, null, this.transaction);
  }

  saveInvoices(invoices: Invoice[]): Promise<void> {
    return this.repository.update(invoices, null, this.transaction);
  }

  fetchInvoice(invoiceId: InvoiceId): Promise<Invoice | null> {
    return this.repository.fetch(invoiceId, null, this.transaction);
  }

  findInvoicesOfOrder(orderId: OrderId): Promise<Invoice[]> {
    return this.repository.findByField("orderId", "==", orderId.value, null);
  }

}
