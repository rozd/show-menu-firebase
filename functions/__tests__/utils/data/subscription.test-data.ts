import {
  SubscriptionModel
} from "../../../src/app/modules/subscriptions/infrastructure/model/subscription.model";
import {Timestamp} from "firebase-admin/firestore";
import {
  SubscriptionStatus
} from "../../../src/app/modules/subscriptions/domain/vo/subscription-status";

export const aSubscription: SubscriptionModel = {
  id: "sub:1",
  planId: "plan:1",
  orderId: "order:1",
  accountId: "acc:1",
  cancellationReason: null,
  suspensionReason: null,
  status: SubscriptionStatus.active,
  createdAt: Timestamp.fromDate(new Date()),
  expiresAt: Timestamp.fromDate(new Date()),
  startedAt: Timestamp.fromDate(new Date()),
  updatedAt: Timestamp.fromDate(new Date()),
}

export function aSubscriptionWith(props: Partial<SubscriptionModel>): SubscriptionModel {
  return {
    ...aSubscription,
    ...props
  }
}
