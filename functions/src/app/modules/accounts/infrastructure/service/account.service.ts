import {Account} from "../../domain/entity/account.entity";
import {CreateAccountContract} from "../../domain/repository/account.contracts";
import {AccountRepository} from "../repository/account.repository";

export class AccountService implements CreateAccountContract {
  constructor(
    private repository: AccountRepository
  ) {
  }

  async create(account: Account): Promise<void> {
    return this.repository.insert(account);
  }
}
