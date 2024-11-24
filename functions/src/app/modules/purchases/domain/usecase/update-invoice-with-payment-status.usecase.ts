import {
  FetchInvoiceContract,
  SaveInvoiceContract
} from "../repository/invoice.contracts";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";
import {NotFoundException} from "../../../../../lib/exceptions";
import {InvoiceId} from "../entity/invoice.entity";
import {PaymentStatus} from "../vo/payment-status.enum";

export class UpdateInvoiceWithPaymentStatusUseCase {

  constructor(
    private readonly invoices: FetchInvoiceContract & SaveInvoiceContract,
    // @ts-ignore: Unused readonly field
    private readonly events: DomainEventRegistry<any>,
  ) {
  }

  async execute(invoiceId: InvoiceId, status: PaymentStatus): Promise<void> {
    const invoice = await this.invoices.fetchInvoice(invoiceId);
    if (!invoice) {
      throw new NotFoundException("Invoice not found");
    }

    invoice.setStatus(status);

    await this.invoices.saveInvoice(invoice);
  }

}
