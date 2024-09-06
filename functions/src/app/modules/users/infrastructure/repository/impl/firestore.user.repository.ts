import {UserRepository} from "../user.repository";
import {User} from "../../../domain/entity/user.entity";
import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {UserModel} from "../../model/user.model";

export class FirestoreUserRepository
  extends FirestoreRepositoryBase<User, UserModel, null>
  implements UserRepository {

  collection(_: null): string {
    return "users";
  }

}
