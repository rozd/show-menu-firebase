import * as admin from "firebase-admin";
import { config } from "../config";

export interface TestUser {
  uid: string;
  email: string;
  idToken: string;
}

export class AuthClient {
  private auth: admin.auth.Auth;
  private authEmulatorHost: string;
  private projectId: string;

  constructor() {
    this.authEmulatorHost = config.authEmulatorHost;
    this.projectId = config.projectId;

    if (!admin.apps.length) {
      admin.initializeApp({
        projectId: this.projectId,
      });
    }

    this.auth = admin.auth();
  }

  /**
   * Exchanges a custom token for an ID token (JWT) via Firebase Auth Emulator REST API.
   */
  async exchangeCustomTokenForIdToken(customToken: string): Promise<string> {
    const url = `http://${this.authEmulatorHost}/identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=fake-api-key`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token: customToken,
        returnSecureToken: true,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Failed to exchange custom token for ID token: ${response.status} - ${err}`);
    }

    const result = (await response.json()) as { idToken: string };
    return result.idToken;
  }

  /**
   * Creates a user in the Auth Emulator and obtains a valid Bearer ID token.
   */
  async createTestUser(email: string, password: string = "SecretPassword123!"): Promise<TestUser> {
    const userRecord = await this.auth.createUser({
      email,
      password,
      emailVerified: true,
    });

    const customToken = await this.auth.createCustomToken(userRecord.uid);
    const idToken = await this.exchangeCustomTokenForIdToken(customToken);

    return {
      uid: userRecord.uid,
      email: userRecord.email!,
      idToken,
    };
  }

  /**
   * Creates an admin user with custom claim { admin: true }.
   */
  async createAdminUser(email: string, password: string = "SecretAdmin123!"): Promise<TestUser> {
    const user = await this.createTestUser(email, password);
    await this.setAdminClaim(user.uid, true);

    // Re-fetch token so custom claims are included in the JWT
    const customToken = await this.auth.createCustomToken(user.uid);
    const idToken = await this.exchangeCustomTokenForIdToken(customToken);

    return {
      uid: user.uid,
      email: user.email,
      idToken,
    };
  }

  async setAdminClaim(uid: string, isAdmin: boolean): Promise<void> {
    await this.auth.setCustomUserClaims(uid, { admin: isAdmin });
  }

  async deleteUser(uid: string): Promise<void> {
    try {
      await this.auth.deleteUser(uid);
    } catch {
      // Ignore if user does not exist
    }
  }

  async clearAllUsers(): Promise<void> {
    try {
      const list = await this.auth.listUsers();
      for (const u of list.users) {
        await this.auth.deleteUser(u.uid);
      }
    } catch {
      // Ignore errors during batch cleanup
    }
  }
}

export const defaultAuthClient = new AuthClient();
