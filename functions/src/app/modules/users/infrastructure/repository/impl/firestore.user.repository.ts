import {UserRepository} from "../user.repository";
import {User} from "../../../domain/entity/user.entity";
import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {UserModel} from "../../model/user.model";
import {UserEnrichment} from "../../../appllication/mapper/user.mapper";

export class FirestoreUserRepository
  extends FirestoreRepositoryBase<User, UserModel, null, UserEnrichment>
  implements UserRepository {

  collection(_: null): string {
    return "users";
  }

}
