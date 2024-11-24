import {
  clearAuth,
  clearFirestore,
  ensureAppLaunched
} from "../../../utils/app.util";
import {
  firebaseTriggerCheckExpiredSubscriptions
} from "../../../steps/firebase.trigger-check-expired-subscriptions.step";
import {aSubscriptionWith} from "../../../utils/data/subscription.test-data";
import {Timestamp} from "firebase-admin/firestore";
import {subDays} from "date-fns";
import {
  addSubscription,
  getSubscriptionForOrder
} from "../../../utils/firestore.util";
import {
  SubscriptionStatus
} from "../../../../src/app/modules/subscriptions/domain/vo/subscription-status";

describe("Subscription Expiration", () => {

  beforeAll(async () => {
    ensureAppLaunched();
  });

  afterAll(async () => {
    await clearAuth();
    await clearFirestore();
  });

  it("should expire subscription ", async () => {

    const now = new Date();
    const yesterday = subDays(now, 1);

    const aSubscriptionExpiringYesterday = aSubscriptionWith({
      expiresAt: Timestamp.fromDate(yesterday),
    })

    await addSubscription(aSubscriptionExpiringYesterday.accountId, aSubscriptionExpiringYesterday);

    await firebaseTriggerCheckExpiredSubscriptions();

    const subscription = await getSubscriptionForOrder(
      aSubscriptionExpiringYesterday.accountId,
      aSubscriptionExpiringYesterday.orderId,
    );

    expect(subscription.status).toBe(SubscriptionStatus.expired);

  });

});
