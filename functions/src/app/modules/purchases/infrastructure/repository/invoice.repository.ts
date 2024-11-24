import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {Invoice} from "../../domain/entity/invoice.entity";

export type InvoiceRepository = RepositoryBase<Invoice, null>
