import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {
  PaymentStatusUpdate,
  PaymentStatusUpdateId
} from "../../domain/entity/payment-status-update.entity";
import {
  PaymentStatusUpdateModel
} from "../../infrastructure/model/payment-status-update.model";
import {Timestamp} from "firebase-admin/firestore";
import {
  PaymentProcessor,
  PaymentProcessorUnion
} from "../../domain/vo/payment-processor.enum";
import {PaymentStatus} from "../../domain/vo/payment-status.enum";
import {InvoiceId} from "../../domain/entity/invoice.entity";

export class PaymentStatusUpdateMapper implements Mapper<PaymentStatusUpdate, PaymentStatusUpdateModel> {

  toPersistence(entity: PaymentStatusUpdate): PaymentStatusUpdateModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      invoiceId: entity.props.invoiceId.value,
      status: entity.props.status,
      origin: JSON.stringify(entity.props.origin),
      originTransactionId: entity.props.originTransactionId,
      originTransactionDate: Timestamp.fromDate(entity.props.originTransactionDate),
      processing: entity.props.processor as PaymentProcessorUnion,
      paymentMethod: entity.props.paymentMethod,
      paymentAmount: entity.props.paymentAmount,
      paymentCurrency: entity.props.paymentCurrency,
      failureCode: entity.props.failureCode,
      failureMessage: entity.props.failureMessage,
    };
  }

  toDomain(model: PaymentStatusUpdateModel): PaymentStatusUpdate {
    return new PaymentStatusUpdate({
      id: new PaymentStatusUpdateId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        invoiceId: new InvoiceId(model.invoiceId),
        status: PaymentStatus[model.status],
        origin: JSON.parse(model.origin),
        originTransactionId: model.originTransactionId,
        originTransactionDate: model.originTransactionDate.toDate(),
        processor: PaymentProcessor[model.processing],
        paymentMethod: model.paymentMethod,
        paymentAmount: model.paymentAmount,
        paymentCurrency: model.paymentCurrency,
        failureCode: model.failureCode,
        failureMessage: model.failureMessage,
      }
    });
  }

  toResponse(entity: PaymentStatusUpdate) {
    throw new Error("Method not implemented.");
  }

}
