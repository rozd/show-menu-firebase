import {
  FirestorePermissionRepositoryBase
} from "./firestore.permission.repository-base";
import {AccountId} from "../../../../accounts/domain/entity/account.entity";
import {AccountPermissionRepository} from "../account-permission.repository";

export class FirestoreAccountPermissionRepository
  extends FirestorePermissionRepositoryBase<AccountId>
  implements AccountPermissionRepository {

  collection(accountId: AccountId): string {
    return `accounts/${accountId.value}/permissions`;
  }

}
