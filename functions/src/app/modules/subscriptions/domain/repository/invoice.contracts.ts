import {Invoice, InvoiceId} from "../entity/invoice.entity";

export interface SaveInvoiceContract {
  saveInvoice(invoice: Invoice): Promise<void>;
}

export interface FetchInvoiceContract {
  fetchInvoice(invoiceId: InvoiceId): Promise<Invoice | null>;
}
