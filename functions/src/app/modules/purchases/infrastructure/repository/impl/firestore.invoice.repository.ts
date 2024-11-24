import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {Invoice} from "../../../domain/entity/invoice.entity";
import {InvoiceModel} from "../../model/invoice.model";

export class FirestoreInvoiceRepository extends FirestoreRepositoryBase<Invoice, InvoiceModel, null> {
  
  collection(context: null): string {
    return "invoices";
  }
  
}
