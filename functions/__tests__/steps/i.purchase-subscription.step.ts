import * as request from "supertest";
import app from "../../src/app";
import {
  PurchaseSubscriptionRequest
} from "../../src/app/modules/subscriptions/application/dto/purchase-subscription.request.dto";
import {
  PlanPriceDTO
} from "../../src/app/modules/plans/application/dto/plan-price.dto";
import {
  PriceDTO
} from "../../src/app/modules/subscriptions/application/dto/price.dto";
import {UserWithIdToken} from "../utils/users.testing-util";
import {getAccountWhereUserIsOwner} from "../utils/firestore.util";

export async function iPurchaseSubscription(user: UserWithIdToken) {
  const accountId = await getAccountWhereUserIsOwner(user.uid);
  return await request(app)
    .post(`/api/v1/accounts/${accountId}/subscriptions`)
    .set("Authorization", `Bearer ${user.token}`)
    .send(new PurchaseSubscriptionRequest({
      planId: "aPlan",
      price: new PlanPriceDTO({
        price: new PriceDTO({
          amount: 100,
          currencyName: "USD",
          currencySymbol: "$",
          currencyBase: 100,
          currencyDigits: 2
        }),
        duration: "monthly",
      })
    }))
}
