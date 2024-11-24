import {RegisterUserProps} from "../entity/user.props";
import {User} from "../entity/user.entity";
import {RegisterUserContract} from "../repository/register-user.contract";
import {Account} from "../../../accounts/domain/entity/account.entity";
import {
  CreateAccountContract
} from "../../../accounts/domain/repository/account.contracts";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class RegisterUserUseCase {
  constructor(
    private readonly users: RegisterUserContract,
    private readonly accounts: CreateAccountContract,
    private readonly registry: DomainEventRegistry<any>
  ) {
  }

  async execute(params: RegisterUserProps): Promise<void> {
    const account = Account.create(
      params.userId,
    );

    const user = User.register(
      params,
      account.id
    );

    await this.users.registerUser(user);
    await this.accounts.createAccount(account);
    this.registry.registerEvents(user.retrieveEvents());
    this.registry.registerEvents(account.retrieveEvents());
  }

}
