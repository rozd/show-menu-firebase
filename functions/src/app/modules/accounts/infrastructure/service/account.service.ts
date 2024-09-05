import {Account, AccountId} from "../../domain/entity/account.entity";
import {
  CreateAccountContract,
  FetchAccountContract, GetAccountsIdsContract
} from "../../domain/repository/account.contracts";
import {AccountRepository} from "../repository/account.repository";

export class AccountService implements
  CreateAccountContract,
  FetchAccountContract,
  GetAccountsIdsContract {
  constructor(
    private repository: AccountRepository
  ) {
  }

  accountIds(): Promise<AccountId[]> {
    return this.repository.ids(null);
  }

  fetch(accountId: AccountId): Promise<Account | null> {
    return this.repository.fetch(accountId, null);
  }

  async create(account: Account): Promise<void> {
    return this.repository.insert(account, null);
  }
}
