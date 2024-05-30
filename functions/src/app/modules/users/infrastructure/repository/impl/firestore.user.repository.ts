import {CreateUserDTO} from "../../dto/create-user.dto";
import {UserRepository} from "../user.repository";
import {Timestamp} from "firebase-admin/firestore";

import * as admin from "firebase-admin";

export class FirestoreUserRepository implements UserRepository {

  async createUser(user: CreateUserDTO): Promise<void> {
    await admin.firestore()
      .collection("users")
      .doc(user.userId)
      .set({...user,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
  }

}
