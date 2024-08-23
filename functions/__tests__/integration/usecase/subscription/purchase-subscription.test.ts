import {RepositoryMock} from "../../../utils/mocks/repository.mock";
import {PaymentGatewayMock} from "../../../utils/mocks/payment-gateway.mock";
import {aSilverPlan} from "../../../utils/data/test.data";
import {
  admin,
  clearAuth,
  clearFirestore,
  ensureAppLaunched
} from "../../../utils/app.testing-util";
import {
  testingUserWithEmail,
  UserWithIdToken
} from "../../../utils/users.testing-util";
import * as request from "supertest";
import app from "../../../../src/app";
import {accountIdForUser} from "../../../utils/accounts.testing-util";
import {
  PurchaseSubscriptionRequest
} from "../../../../src/app/modules/subscriptions/application/dto/purchase-subscription.request.dto";
import {
  PlanPriceDTO
} from "../../../../src/app/modules/plans/application/dto/plan-price.dto";
import {
  PriceDTO
} from "../../../../src/app/modules/subscriptions/application/dto/price.dto";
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


describe("Purchase Subscription", () => {
  let user: UserWithIdToken;
  let accountId: string;

  beforeAll(async () => {
    ensureAppLaunched();

    override({
      planService: new PlanService(
        new RepositoryMock<Plan, PlanModel, any>({
          fetch: jest.fn().mockResolvedValue(aSilverPlan),
        }),
      ),
      paymentService: new PaymentService(
        new PaymentGatewayMock({
          pay: jest.fn().mockResolvedValue("https://example.com/payment_page.html"),
        }),
      )
    })

    user = await testingUserWithEmail("testuser@example.com");

    accountId = await accountIdForUser(user.uid);

  }, 10000);

  afterAll(async () => {
    await clearAuth();
    await clearFirestore();
    reset();
  });

  it("should create an Order, an Invoice and a CheckoutSession on Subscription purchase and return a Payment URL", async () => {
    const res = await request(app)
      .post(`/api/v1/accounts/${accountId}/subscriptions`)
      .set("Authorization", `Bearer ${user.token}`)
      .send(new PurchaseSubscriptionRequest({
        planId: "aPlan",
        price: new PlanPriceDTO({
          price: new PriceDTO({
            amount: 100,
            currency: "USD",
          }),
          duration: "monthly",
        })
      }));
    expect(res.status).toBe(200);
    expect(res.text).toEqual("https://example.com/payment_page.html");

    const sessionSnp = await admin.firestore()
      .collection(`accounts/${accountId}/checkout-sessions`)
      .where("paymentPageURL", "==", "https://example.com/payment_page.html")
      .get();
    expect(sessionSnp.size).toBe(1);

    const session = sessionSnp.docs[0].data();

    const orderSnp = await admin.firestore()
      .collection(`accounts/${accountId}/orders`)
      .doc(session.orderId)
      .get();
    expect(orderSnp.exists).toBeTruthy();

    const invoiceSnp = await admin.firestore()
      .collection("invoices")
      .where("orderId", "==", session.orderId)
      .get();
    expect(invoiceSnp.size).toBe(1);

  });

});
