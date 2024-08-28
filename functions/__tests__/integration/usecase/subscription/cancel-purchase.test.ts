import {
  admin,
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
  getPendingCheckoutSessionForAccount
} from "../../../utils/firestore.util";
import {
  iPurchaseSubscription
} from "../../../steps/i.purchase-subscription.step";
import {iCancelPurchase} from "../../../steps/i.cancel-purchase.step";
import {override} from "../../../../src/app/core/context";
import {
  PlanService
} from "../../../../src/app/modules/plans/application/service/plan.service";
import {RepositoryMock} from "../../../utils/mocks/repository.mock";
import {
  Plan
} from "../../../../src/app/modules/plans/domain/entity/plan.entity";
import {
  PlanModel
} from "../../../../src/app/modules/plans/infrastructure/model/plan.model";
import {aSilverMonthPlan} from "../../../utils/data/test.data";
import {
  PaymentService
} from "../../../../src/app/modules/subscriptions/infrastructure/service/payment.service";
import {PaymentGatewayMock} from "../../../utils/mocks/payment-gateway.mock";
import {
  OrderStatus
} from "../../../../src/app/modules/subscriptions/domain/vo/order-status.enum";
import {
  PaymentStatus
} from "../../../../src/app/modules/subscriptions/domain/vo/payment-status.enum";

describe("Cancel Purchase", () => {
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
  });

  beforeEach(async () => {
    await iPurchaseSubscription(user);
  });

  afterEach(async () => {
    await clearAccount(accountId);
    await clearInvoices();
  });

  it("should delete CheckoutSession and Order with Invoice", async () => {
    const session = await getPendingCheckoutSessionForAccount(accountId);

    const res = await iCancelPurchase(user);
    expect(res.status).toBe(200);

    const sessionSnp = await admin.firestore()
      .collection(`accounts/${accountId}/checkout-sessions`)
      .get();
    expect(sessionSnp.size).toBe(0);

    const order = await getOrder(accountId, session.orderId);
    expect(order.status).toBe(OrderStatus.cancelled);

    const invoice = await getInvoice(session.invoiceId);
    expect(invoice.status).toBe(PaymentStatus.cancelled);

  });

});
