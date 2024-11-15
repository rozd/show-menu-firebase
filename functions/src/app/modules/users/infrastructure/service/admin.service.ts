import {
  RegisterAdminContract
} from "../../domain/repository/register-user.contract";
import {UserId} from "../../domain/entity/user.entity";
import * as admin from "firebase-admin";
import {ADMIN_EMAILS} from "../../appllication/constants";

export class AdminService implements RegisterAdminContract {
  constructor(
    private readonly _: any,
  ) {
  }

  async registerAdmin(userId: UserId, email: string): Promise<void> {
    if (!ADMIN_EMAILS.includes(email)) {
      throw new Error("Invalid email");
    }
    await admin.auth().setCustomUserClaims(userId.value, {
      admin: true,
    });
  }

}
