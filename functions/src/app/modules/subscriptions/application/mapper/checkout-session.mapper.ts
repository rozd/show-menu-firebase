import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {
  CheckoutSession,
  CheckoutSessionId
} from "../../domain/entity/checkout-session.enitity";
import {
  CheckoutSessionModel
} from "../../infrastructure/model/checkout-session.model";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../../domain/entity/order.entity";
import {Timestamp} from "firebase-admin/firestore";

export class CheckoutSessionMapper implements Mapper<CheckoutSession, CheckoutSessionModel> {

  toPersistence(entity: CheckoutSession): CheckoutSessionModel {
    return {
      id: entity.props.orderId.value,
      updatedAt: Timestamp.fromDate(entity.props.updatedAt),
      createdAt: Timestamp.fromDate(entity.props.createdAt),
      orderId: entity.props.orderId.value,
      accountId: entity.props.accountId.value,
      customerId: entity.props.customerId.value,
      status: entity.props.status,
      paymentPageURL: entity.props.paymentPageURL
    }
  }

  toDomain(model: CheckoutSessionModel): CheckoutSession {
    return new CheckoutSession({
      id: new CheckoutSessionId(model.orderId),
      props: {
        orderId: new OrderId(model.orderId),
        accountId: new AccountId(model.accountId),
        customerId: new UserId(model.customerId),
        status: model.status,
        paymentPageURL: model.paymentPageURL
      }
    });
  }

  toResponse(entity: CheckoutSession) {
    throw new Error("Method not implemented.");
  }

}
