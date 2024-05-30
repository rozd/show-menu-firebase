import {Account} from "../entity/account.entity";

export interface CreateAccountContract {

  create(account: Account): Promise<void>

}
