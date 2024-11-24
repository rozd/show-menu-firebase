import {Account, AccountId} from "../entity/account.entity";

export interface CreateAccountContract {
  createAccount(account: Account): Promise<void>
}

export interface FetchAccountContract {
  fetch(accountId: AccountId): Promise<Account | null>
}

export interface UpdateAccountContract {
  update(account: Account): Promise<void>
}

export interface GetAccountsIdsContract {
  accountIds(): Promise<AccountId[]>
}
