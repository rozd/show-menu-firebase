import {Account, AccountId} from "../../domain/entity/account.entity";
import {
  CreateAccountContract,
  FetchAccountContract
} from "../../domain/repository/account.contracts";
import {AccountRepository} from "../repository/account.repository";

export class AccountService implements CreateAccountContract, FetchAccountContract {
  constructor(
    private repository: AccountRepository
  ) {
  }

  fetch(accountId: AccountId): Promise<Account | null> {
    return this.repository.fetch(accountId, null);
  }

  async create(account: Account): Promise<void> {
    return this.repository.insert(account, null);
  }
}
