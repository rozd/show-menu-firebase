import {
  SubscriptionMapper
} from "../../../../../../../src/app/modules/subscriptions/application/mapper/subscription.mapper";
import {
  Subscription,
  SubscriptionId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/subscription.entity";
import {
  SubscriptionStatus
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/subscription-status";
import {Timestamp} from "firebase-admin/firestore";
import {
  SubscriptionModel
} from "../../../../../../../src/app/modules/subscriptions/infrastructure/model/subscription.model";
import {
  AccountId
} from "../../../../../../../src/app/modules/accounts/domain/entity/account.entity";
import {
  OrderId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/order.entity";
import {
  PlanId
} from "../../../../../../../src/app/modules/plans/domain/entity/plan.entity";

describe("SubscriptionMapper", () => {
  const subscriptionMapper = new SubscriptionMapper();

  it("should map Subscription entity to SubscriptionModel", () => {
    const subscription = new Subscription({
      id: new SubscriptionId("subscription-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        planId: new PlanId("plan-id"),
        orderId: new OrderId("order-id"),
        accountId: new AccountId("account-id"),
        status: SubscriptionStatus.active,
        startedAt: new Date("2023-01-03T00:00:00.000Z"),
        expiresAt: new Date("2023-01-04T00:00:00.000Z"),
      },
    });

    const subscriptionModel = subscriptionMapper.toPersistence(subscription);

    expect(subscriptionModel).toEqual({
      id: "subscription-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      planId: "plan-id",
      orderId: "order-id",
      accountId: "account-id",
      status: "active",
      startedAt: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      expiresAt: Timestamp.fromDate(new Date("2023-01-04T00:00:00.000Z")),
    });
  });

  it("should map SubscriptionModel to Subscription entity", () => {
    const subscriptionModel: SubscriptionModel = {
      id: "subscription-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      planId: "plan-id",
      orderId: "order-id",
      accountId: "account-id",
      status: "active",
      startedAt: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      expiresAt: Timestamp.fromDate(new Date("2023-01-04T00:00:00.000Z")),
    };

    const subscription = subscriptionMapper.toDomain(subscriptionModel);

    expect(subscription.id.value).toBe("subscription-id");
    expect(subscription.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(subscription.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(subscription.props.planId.value).toBe("plan-id");
    expect(subscription.props.orderId.value).toBe("order-id");
    expect(subscription.props.accountId.value).toBe("account-id");
    expect(subscription.props.status).toBe(SubscriptionStatus.active);
    expect(subscription.props.startedAt).toEqual(new Date("2023-01-03T00:00:00.000Z"));
    expect(subscription.props.expiresAt).toEqual(new Date("2023-01-04T00:00:00.000Z"));
  });

});
