import * as admin from "firebase-admin";
import {
  clearAuth,
  clearFirestore,
  ensureAppLaunched
} from "../../../utils/app.testing-util";
import {testingUserWithEmail} from "../../../utils/users.testing-util";

describe("User Triggers", () => {
  let userId: string;

  beforeAll(async () => {
    ensureAppLaunched();

    const user = await testingUserWithEmail("testuser@example.com");

    userId = user.uid;

  }, 10000);

  afterAll(async () => {
    await clearAuth();
    await clearFirestore();
  });

  it("should create User Profile on User creation", async () => {
    const userSnp =
      await admin.firestore()
        .collection("users")
        .doc(userId)
        .get();

    expect(userSnp.exists).toBeTruthy()

    const userData = userSnp.data();
    expect(userData).toHaveProperty("createdAt");
    expect(userData).toHaveProperty("updatedAt");
  });

  it("should create Account on User creation and give User an Owner role on that Account", async () => {
    const ownerRoleSnp = await admin.firestore()
      .collection("users")
      .doc(userId)
      .collection("roles")
      .doc("owner")
      .get()

    expect(ownerRoleSnp.exists).toBeTruthy();

    const ownerRoleData = ownerRoleSnp.data();
    expect(ownerRoleData).toHaveProperty("accountIds");
    expect(ownerRoleData!.accountIds).toHaveLength(1);

    const accountId = ownerRoleData!.accountIds[0];

    const accountSnp = await admin.firestore()
      .collection("accounts")
      .doc(accountId)
      .get();

    expect(accountSnp.exists).toBeTruthy();

    const accountData = accountSnp.data();
    expect(accountData).toHaveProperty("userIds");
    expect(accountData!.userIds).toContain(userId);
  });
});
