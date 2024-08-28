import {RepositoryMock} from "../../../utils/mocks/repository.mock";
import {aSilverMonthPlan} from "../../../utils/data/test.data";
import {
  clearAuth,
  clearFirestore,
  ensureAppLaunched
} from "../../../utils/app.util";
import {
  testingUserWithEmail,
  UserWithIdToken
} from "../../../utils/users.testing-util";
import {
  clearAccount,
  clearInvoices,
  getAccountWhereUserIsOwner,
  getInvoice,
  getOrder,
  getPaymentStatusUpdates,
  getPaymentTransaction,
  getPendingCheckoutSessionForAccount, getSubscriptionForOrder,
  getSubscriptionsWithStatus,
  hasPendingCheckoutSessionForAccount
} from "../../../utils/firestore.util";
import {
  Plan
} from "../../../../src/app/modules/plans/domain/entity/plan.entity";
import {
  PlanModel
} from "../../../../src/app/modules/plans/infrastructure/model/plan.model";
import {override, reset} from "../../../../src/app/core/context";
import {
  PlanService
} from "../../../../src/app/modules/plans/application/service/plan.service";
import {
  iPurchaseSubscription
} from "../../../steps/i.purchase-subscription.step";
import {
  liqpaySendSubscriptionSuccess
} from "../../../steps/liqpay.send-subscription-success.step";
import {
  LiqPayPaymentGateway
} from "../../../../src/app/modules/subscriptions/infrastructure/service/liqpay/liqpay.payment-gateway";
import {
  Invoice
} from "../../../../src/app/modules/subscriptions/domain/entity/invoice.entity";
import {
  SubscriptionStatus
} from "../../../../src/app/modules/subscriptions/domain/vo/subscription-status";

describe("Purchase Subscription", () => {
  let user: UserWithIdToken;
  let accountId: string;

  beforeAll(async () => {
    ensureAppLaunched();

    override({
      planService: new PlanService(
        new RepositoryMock<Plan, PlanModel, any>({
          fetch: jest.fn().mockResolvedValue(aSilverMonthPlan),
        }),
      ),
      paymentGateway: new LiqPayPaymentGatewayStub(),
    });

    user = await testingUserWithEmail("testuser@example.com");

    accountId = await getAccountWhereUserIsOwner(user.uid);

  }, 10000);

  afterAll(async () => {
    await clearAuth();
    await clearFirestore();
    reset();
  });

  beforeEach(async () => {
    await iPurchaseSubscription(user);
  });

  afterEach(async () => {
    await clearAccount(accountId);
    await clearInvoices();
  });

  it("Should update an Order and an Invoice statuses, remove a CheckoutSession, save transaction information and dispatch OrderCompletedEvent on Successful Subscription response from a Payment Gateway", async () => {
    const session = await getPendingCheckoutSessionForAccount(accountId);

    const originalTransactionId = 1111111111;

    const res = await liqpaySendSubscriptionSuccess(session.invoiceId, originalTransactionId);
    expect(res.status).toBe(200);

    expect(await hasPendingCheckoutSessionForAccount(accountId)).toBe(false);

    const order = await getOrder(accountId, session.orderId);
    expect(order.status).toBe("completed");

    const invoice = await getInvoice(session.invoiceId);
    expect(invoice.status).toBe("paid");

    const transactionId = `liqpay-${originalTransactionId}`;

    const transaction = await getPaymentTransaction(accountId, session.orderId, transactionId);
    expect(transaction.status).toBe("paid");

    const updates = await getPaymentStatusUpdates(accountId, session.orderId, transactionId);
    expect(updates).toHaveLength(1);

    const subscriptions = await getSubscriptionsWithStatus(accountId, SubscriptionStatus.active);
    expect(subscriptions).toHaveLength(1);

    const subscription = await getSubscriptionForOrder(accountId, session.orderId);
    expect(subscription).not.toBeNull();
    expect(subscription!.status).toBe(SubscriptionStatus.active);
    expect(subscription!.planId).toBe(aSilverMonthPlan.id.value);
    expect(subscription!.orderId).toBe(session.orderId);
    expect(subscription!.startedAt).not.toBeNull();
    expect(subscription!.expiresAt).not.toBeNull();
  });
});

class LiqPayPaymentGatewayStub extends LiqPayPaymentGateway {
  override async pay(invoice: Invoice): Promise<string> {
    return "https://example.com/payment_page.html";
  }
}
