import {
  admin,
  defaultAuthClient,
  defaultFirestoreClient,
  waitFor,
  TestUser,
  UserProfileDoc,
  UserRoleDoc,
  AccountDoc,
} from "../src";

describe("User Onboarding & Account Provisioning Contract", () => {
  let createdUser: TestUser | null = null;
  let createdAccountId: string | null = null;

  afterAll(async () => {
    if (createdUser) {
      await defaultAuthClient.deleteUser(createdUser.uid);
      await defaultFirestoreClient.deleteDocument(`users/${createdUser.uid}/roles/owner`);
      await defaultFirestoreClient.deleteDocument(`users/${createdUser.uid}`);
    }
    if (createdAccountId) {
      await defaultFirestoreClient.deleteDocument(`accounts/${createdAccountId}`);
    }
  });

  it("should provision User Profile upon Auth user creation", async () => {
    const email = `onboarding-${Date.now()}@example.com`;

    // Public contract action: User signs up / is created in Firebase Auth
    createdUser = await defaultAuthClient.createTestUser(email);
    expect(createdUser.uid).toBeDefined();

    const uid = createdUser.uid;

    // Asynchronous assertion: User profile document is created
    const userDoc = await waitFor<UserProfileDoc>(
      async () => {
        const doc = await defaultFirestoreClient.getDocument<UserProfileDoc>(`users/${uid}`);
        return doc && doc.createdAt ? doc : null;
      },
      { description: `Firestore document users/${uid}`, timeoutMs: 15000 }
    );

    expect(userDoc).toBeDefined();
    expect(userDoc.createdAt).toBeDefined();
    expect(userDoc.updatedAt).toBeDefined();
  });

  it("should link Account to User when Account is created", async () => {
    expect(createdUser).toBeDefined();
    const uid = createdUser!.uid;
    createdAccountId = `account-${Date.now()}`;

    // Account creation in Firestore
    await defaultFirestoreClient.setDocument(`accounts/${createdAccountId}`, {
      creator: uid,
      name: "Test Account",
      createdAt: admin.firestore.Timestamp.now(),
      updatedAt: admin.firestore.Timestamp.now(),
    });

    // Asynchronous assertion: Account trigger updates users/{uid}.accounts
    const userDoc = await waitFor<any>(
      async () => {
        const doc = await defaultFirestoreClient.getDocument<any>(`users/${uid}`);
        return doc && doc.accounts && doc.accounts.includes(createdAccountId!) ? doc : null;
      },
      { description: `User accounts array in users/${uid} containing ${createdAccountId}`, timeoutMs: 10000 }
    );

    expect(userDoc.accounts).toContain(createdAccountId);
  });
});
