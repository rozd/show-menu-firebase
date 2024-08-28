import {RepositoryMock} from "../../../utils/mocks/repository.mock";
import {PaymentGatewayMock} from "../../../utils/mocks/payment-gateway.mock";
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
  getCheckoutSessionWithPaymentPageURL,
  getInvoice,
  getOrder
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
  PaymentService
} from "../../../../src/app/modules/subscriptions/infrastructure/service/payment.service";
import {
  iPurchaseSubscription
} from "../../../steps/i.purchase-subscription.step";
import {
  CheckoutSessionStatus
} from "../../../../src/app/modules/subscriptions/domain/vo/checkout-session-status";
import {
  OrderStatus
} from "../../../../src/app/modules/subscriptions/domain/vo/order-status.enum";
import {
  PaymentStatus
} from "../../../../src/app/modules/subscriptions/domain/vo/payment-status.enum";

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
      paymentService: new PaymentService(
        new PaymentGatewayMock({
          pay: jest.fn().mockResolvedValue("https://example.com/payment_page.html"),
        }),
      )
    })

    user = await testingUserWithEmail("testuser@example.com");

    accountId = await getAccountWhereUserIsOwner(user.uid);

  }, 10000);

  afterAll(async () => {
    await clearAuth();
    await clearFirestore();
    reset();
  });

  afterEach(async () => {
    await clearAccount(accountId);
    await clearInvoices();
  });

  it("should create an Order, an Invoice and a CheckoutSession on Subscription purchase and return a Payment URL", async () => {
    const res = await iPurchaseSubscription(user);

    expect(res.status).toBe(200);
    expect(res.text).toEqual("https://example.com/payment_page.html");

    const session = await getCheckoutSessionWithPaymentPageURL(accountId, "https://example.com/payment_page.html");
    expect(session).not.toBeNull();
    expect(session!.status).toBe(CheckoutSessionStatus.pending);

    const order = await getOrder(accountId, session!.orderId);
    expect(order.status).toBe(OrderStatus.created);

    const invoice = await getInvoice(session!.invoiceId);
    expect(invoice.status).toBe(PaymentStatus.pending);
  });

  it("should fail if a pending CheckoutSession already exists", async () => {
    const firstRes = await iPurchaseSubscription(user);
    expect(firstRes.status).toBe(200);

    const secondRes = await iPurchaseSubscription(user);
    expect(secondRes.status).toBe(409);
  });

});
