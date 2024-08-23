import {RepositoryMock} from "../../../utils/mocks/repository.mock";
import {PaymentGatewayMock} from "../../../utils/mocks/payment-gateway.mock";
import {aSilverPlan} from "../../../utils/data/test.data";
jest.mock("../../../../src/app/core/context", () => {
  const originalContext = jest.requireActual("../../../../src/app/core/context");
  return {
    ...originalContext,
    planRepository: new RepositoryMock<Plan, PlanModel, any>({
      fetch: jest.fn().mockResolvedValue(aSilverPlan),
    }),
    paymentGateway: new PaymentGatewayMock({
      pay: jest.fn().mockResolvedValue("https://example.com/payment_page.html"),
    })
  };
});

import {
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


describe("Purchase Subscription", () => {
  let user: UserWithIdToken;
  let accountId: string;

  beforeAll(async () => {
    ensureAppLaunched();

    user = await testingUserWithEmail("testuser@example.com");

    accountId = await accountIdForUser(user.uid);

  }, 10000);

  afterAll(async () => {
    await clearAuth();
    await clearFirestore();
  });

  it("should create a CheckoutSession and Order on Subscription purchase", async () => {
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
    expect(res.body).toEqual("https://example.com/payment_page.html");
  });

});
