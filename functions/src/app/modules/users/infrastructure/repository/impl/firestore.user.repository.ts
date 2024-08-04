import {CreateUserDTO} from "../../dto/create-user.dto";
import {UserRepository} from "../user.repository";
import {Timestamp} from "firebase-admin/firestore";

import * as admin from "firebase-admin";
import {firestore} from "firebase-admin";
import {User} from "../../../domain/entity/user.entity";


export class FirestoreUserRepository implements UserRepository {
  constructor(
  ) {
  }

  async createUser(user: CreateUserDTO): Promise<void> {
    await admin.firestore()
      .collection("users")
      .doc(user.userId)
      .set({...user,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
  }

  async createInTransaction(
    user: User,
    transaction: firestore.Transaction,
  ): Promise<void> {
    transaction.set(
      admin.firestore()
        .collection("users")
        .doc(user.id.value),
      {...user.profile,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      },
    );
    for (const userRole of user.roles) {
      transaction.set(
        admin.firestore()
          .collection("users")
          .doc(user.id.value)
          .collection("roles")
          .doc(userRole.roleId.value),
        {
          accountIds: userRole.context.accountIds.map(id => id.value),
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        }
      );
      // for (const accountId of userRole.context.accountIds) {
      //   transaction.set(
      //     admin.firestore()
      //       .collection("users")
      //       .doc(user.id.value)
      //       .collection("roles")
      //       .doc(userRole.roleId.value)
      //       .collection("accounts")
      //       .doc(accountId.value),
      //     {},
      //   );
      // }
    }
  }

}
