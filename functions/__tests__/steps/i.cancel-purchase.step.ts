import * as request from "supertest";
import {UserWithIdToken} from "../utils/users.testing-util";
import {
  getAccountWhereUserIsOwner,
  getPendingCheckoutSessionForAccount
} from "../utils/firestore.util";
import {app} from "../utils/app.util";

export async function iCancelPurchase(user: UserWithIdToken) {
  const accountId = await getAccountWhereUserIsOwner(user.uid);
  const session = await getPendingCheckoutSessionForAccount(accountId);
  return await request(app)
    .delete(`/api/v1/accounts/${accountId}/checkout-sessions/${session.id}`)
    .set("Authorization", `Bearer ${user.token}`)
    .send();
}
