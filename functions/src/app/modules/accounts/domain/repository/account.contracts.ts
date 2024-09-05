import {Account, AccountId} from "../entity/account.entity";

export interface CreateAccountContract {
  create(account: Account): Promise<void>
}

export interface FetchAccountContract {
  fetch(accountId: AccountId): Promise<Account | null>
}

export interface GetAccountsIdsContract {
  accountIds(): Promise<AccountId[]>
}
