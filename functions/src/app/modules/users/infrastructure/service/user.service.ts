import {User} from "../../domain/entity/user.entity";
import {
  CreateUserContract
} from "../../domain/repository/user-signup.contracts";
import {UserRepository} from "../repository/user.repository";
import {
  TransactionManager
} from "../../../../core/transactions/transaction.manager";

export class UserService implements CreateUserContract {

  constructor(
    private readonly repository: UserRepository,
    private readonly transactions: TransactionManager,
  ) {
  }

  async createUser(user: User): Promise<void> {
    return this.transactions.transaction(async (transaction) => {
      await this.repository.createInTransaction(user, transaction)
    });
  }
}
