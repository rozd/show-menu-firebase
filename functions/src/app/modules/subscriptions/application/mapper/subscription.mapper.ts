import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {
  Subscription,
  SubscriptionId
} from "../../domain/entity/subscription.entity";
import {SubscriptionModel} from "../../infrastructure/model/subscription.model";
import {Timestamp} from "firebase-admin/firestore";
import {SubscriptionStatus} from "../../domain/vo/subscription-status";
import {PlanId} from "../../../plans/domain/entity/plan.entity";
import {OrderId} from "../../../purchases/domain/entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class SubscriptionMapper implements Mapper<Subscription, SubscriptionModel> {

  toPersistence(entity: Subscription): SubscriptionModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      planId: entity.props.planId.value,
      orderId: entity.props.orderId.value,
      accountId: entity.props.accountId.value,
      status: entity.props.status,
      startedAt: Timestamp.fromDate(entity.props.startedAt),
      expiresAt: Timestamp.fromDate(entity.props.expiresAt),
      suspensionReason: entity.props.suspensionReason,
      cancellationReason: entity.props.cancellationReason
    };
  }

  toDomain(model: SubscriptionModel): Subscription {
    return new Subscription({
      id: new SubscriptionId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        planId: new PlanId(model.planId),
        orderId: new OrderId(model.orderId),
        accountId: new AccountId(model.accountId),
        status: SubscriptionStatus[model.status],
        startedAt: model.startedAt.toDate(),
        expiresAt: model.expiresAt.toDate(),
        suspensionReason: model.suspensionReason,
        cancellationReason: model.cancellationReason
      },
    });
  }

  toResponse(entity: Subscription) {
    throw new Error("Method not implemented.");
  }

}
