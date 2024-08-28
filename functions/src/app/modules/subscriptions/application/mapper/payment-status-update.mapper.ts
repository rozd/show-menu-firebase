import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {
  PaymentStatusUpdate,
  PaymentStatusUpdateId
} from "../../domain/entity/payment-status-update.entity";
import {
  PaymentStatusUpdateModel
} from "../../infrastructure/model/payment-status-update.model";
import {Timestamp} from "firebase-admin/firestore";
import {OrderId} from "../../domain/entity/order.entity";
import {PaymentProcessor} from "../../domain/vo/payment-processor.enum";
import {PaymentStatus} from "../../domain/vo/payment-status.enum";

export class PaymentStatusUpdateMapper implements Mapper<PaymentStatusUpdate, PaymentStatusUpdateModel> {

  toPersistence(entity: PaymentStatusUpdate): PaymentStatusUpdateModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      orderId: entity.props.invoiceId.value,
      status: entity.props.status,
      origin: JSON.stringify(entity.props.origin),
      originTransactionId: entity.props.originTransactionId,
      originTransactionDate: Timestamp.fromDate(entity.props.originTransactionDate),
      processing: entity.props.processor,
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
        invoiceId: new OrderId(model.orderId),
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
