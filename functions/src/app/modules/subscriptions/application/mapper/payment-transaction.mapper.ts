import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {
  PaymentTransaction,
  PaymentTransactionId
} from "../../domain/entity/payment-transaction.entity";
import {
  PaymentTransactionModel
} from "../../infrastructure/model/payment-transaction.model";
import {Timestamp} from "firebase-admin/firestore";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../../domain/entity/order.entity";
import {
  PaymentProcessor,
  PaymentProcessorUnion
} from "../../domain/vo/payment-processor.enum";
import {PaymentStatus} from "../../domain/vo/payment-status.enum";

export class PaymentTransactionMapper implements Mapper<PaymentTransaction, PaymentTransactionModel> {
  toPersistence(entity: PaymentTransaction): PaymentTransactionModel {
    return {
      id: entity.id.value,
      status: entity.props.status,
      orderId: entity.props.orderId.value,
      accountId: entity.props.accountId.value,
      customerId: entity.props.customerId.value,
      origin: JSON.stringify(entity.props.origin),
      originTransactionId: entity.props.originTransactionId,
      originTransactionDate: Timestamp.fromDate(entity.props.originTransactionDate),
      processor: entity.props.processor as PaymentProcessorUnion,
      paymentAmount: entity.props.paymentAmount,
      paymentCurrency: entity.props.paymentCurrency,
      paymentPageURL: entity.props.paymentPageURL,
      failureCode: entity.props.failureCode,
      failureMessage: entity.props.failureMessage,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
    };
  }

  toDomain(model: PaymentTransactionModel): PaymentTransaction {
    return new PaymentTransaction({
      id: new PaymentTransactionId(model.id),
      props: {
        status: PaymentStatus[model.status],
        orderId: new OrderId(model.orderId),
        accountId: new AccountId(model.accountId),
        customerId: new UserId(model.customerId),
        origin: JSON.parse(model.origin),
        originTransactionId: model.originTransactionId,
        originTransactionDate: model.originTransactionDate.toDate(),
        processor: PaymentProcessor[model.processor],
        paymentAmount: model.paymentAmount,
        paymentCurrency: model.paymentCurrency,
        paymentPageURL: model.paymentPageURL,
        failureCode: model.failureCode,
        failureMessage: model.failureMessage
      },
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
    });
  }

  toResponse(entity: PaymentTransaction) {
    throw new Error("Method not implemented.");
  }

}
