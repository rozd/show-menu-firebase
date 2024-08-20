import {
  RegisterUserContract
} from "../../domain/repository/register-user.contract";
import {UserRepository} from "../repository/user.repository";
import {
  AccountRepository
} from "../../../accounts/infrastructure/repository/account.repository";
import {
  TransactionManager
} from "../../../../core/transactions/transaction.manager";
import {User} from "../../domain/entity/user.entity";
import {Account} from "../../../accounts/domain/entity/account.entity";

export class RegisterUserService implements RegisterUserContract {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly accountRepository: AccountRepository,
    private readonly transactions: TransactionManager,
  ) {
  }

  registerUser(user: User, account: Account): Promise<void> {
    return this.transactions.transaction(async (transaction) => {
      await this.userRepository.createInTransaction(user, transaction,);
      await this.accountRepository.insertInTransaction(account, null, transaction);
    });
  }
}
