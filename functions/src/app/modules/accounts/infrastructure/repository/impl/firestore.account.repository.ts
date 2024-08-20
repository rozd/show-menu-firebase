import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {AccountRepository} from "../account.repository";
import {Account} from "../../../domain/entity/account.entity";
import {AccountModel} from "../../model/account.model";

export class FirestoreAccountRepository
  extends FirestoreRepositoryBase<Account, AccountModel, null>
  implements AccountRepository
{
  collection(_: any): string {
    return "accounts";
  }

}
