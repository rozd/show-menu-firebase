import {UserId} from "../../../domain/entity/user.entity";
import {UserRoleRepository} from "../user-role.repository";
import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {UserRoleModel} from "../../model/user-role.model";
import {UserRole} from "../../../domain/entity/user-role.entity";

export class FirestoreUserRoleRepository
  extends FirestoreRepositoryBase<UserRole, UserRoleModel, UserId>
  implements UserRoleRepository {

  collection(context: UserId): string {
    return `users/${context.value}/roles`;
  }

}
