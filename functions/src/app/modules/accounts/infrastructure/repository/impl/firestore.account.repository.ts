import {CreateAccountDTO} from "../../dto/create-account.dto";
import {AccountRepository} from "../account.repository";
import * as admin from "firebase-admin";
import {firestore} from "firebase-admin";
import {Timestamp} from "firebase-admin/firestore";
import {Account} from "../../../domain/entity/account.entity";
import {AccountMapper} from "../../mapper/account.mapper";

export class FirestoreAccountRepository implements AccountRepository {
  constructor(
  ) {
  }
  async create(account: CreateAccountDTO): Promise<void> {
    await admin.firestore()
      .collection("accounts")
      .doc(account.accountId)
      .set({...account,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
  }

  async createInTransaction(
    account: Account,
    transaction: firestore.Transaction,
  ): Promise<void> {
    transaction.set(
      admin.firestore()
        .collection("accounts")
        .doc(account.id.value),
      {...AccountMapper.toCreateDTO(account),
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      },
    );
  }
}
