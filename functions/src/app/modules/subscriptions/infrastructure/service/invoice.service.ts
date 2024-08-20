import { InvoiceId, Invoice } from "../../domain/entity/invoice.entity";
import {
  FetchInvoiceContract,
  SaveInvoiceContract
} from "../../domain/repository/invoice.contracts";
import {InvoiceRepository} from "../repository/invoice.repository";

export class InvoiceService implements FetchInvoiceContract, SaveInvoiceContract {
  constructor(
    private readonly repository: InvoiceRepository,
  ) {
  }

  saveInvoice(invoice: Invoice): Promise<void> {
    return this.repository.update(invoice, null);
  }

  fetchInvoice(invoiceId: InvoiceId): Promise<Invoice | null> {
    return this.repository.fetch(invoiceId, null);
  }

}
