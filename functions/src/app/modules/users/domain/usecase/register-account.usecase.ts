import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  FetchUserContract,
  UpdateUserContract
} from "../repository/user.contracts";
import {
  FetchAccountContract
} from "../../../accounts/domain/repository/account.contracts";

export class RegisterAccountUseCase {
  constructor(
    private readonly accounts: FetchAccountContract,
    private readonly users: FetchUserContract & UpdateUserContract,
    private readonly events: DomainEventRegistry<any>,
  ) {
  }

  async execute(
    accountId: AccountId,
  ): Promise<void> {

    const account = await this.accounts.fetch(accountId);
    if (!account) {
      throw new NotFoundException("Account not found");
    }

    const user = await this.users.fetchUser(account.creator);
    if (!user) {
      throw new NotFoundException("User not found");
    }

    user.addAccount(accountId);

    await this.users.update(user);
    this.events.registerEvents(user.retrieveEvents());
  }
}
