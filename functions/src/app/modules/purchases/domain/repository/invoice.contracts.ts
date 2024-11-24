import {Invoice, InvoiceId} from "../entity/invoice.entity";
import {OrderId} from "../entity/order.entity";

export interface SaveInvoiceContract {
  saveInvoice(invoice: Invoice): Promise<void>;
}

export interface SaveInvoicesContract {
  saveInvoices(invoices: Invoice[]): Promise<void>;
}

export interface FetchInvoiceContract {
  fetchInvoice(invoiceId: InvoiceId): Promise<Invoice | null>;
}

export interface FindInvoicesOfOrderContract {
  findInvoicesOfOrder(orderId: OrderId): Promise<Invoice[]>;
}
