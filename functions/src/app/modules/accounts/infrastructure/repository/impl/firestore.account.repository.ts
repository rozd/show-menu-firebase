import {CreateAccountDTO} from "../../dto/create-account.dto";
import {AccountRepository} from "../account.repository";
import * as admin from "firebase-admin";
import {Timestamp} from "firebase-admin/firestore";

export class FirestoreAccountRepository implements AccountRepository {
  async create(account: CreateAccountDTO): Promise<void> {
    await admin.firestore()
      .collection("accounts")
      .doc(account.accountId)
      .set({...account,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
  }
}
