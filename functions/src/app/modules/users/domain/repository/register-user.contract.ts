import {Account} from "../../../accounts/domain/entity/account.entity";
import {User} from "../entity/user.entity";

export interface RegisterUserContract {
  registerUser(user: User, account: Account): Promise<void>
}
