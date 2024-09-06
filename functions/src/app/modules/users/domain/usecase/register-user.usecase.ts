import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {RegisterUserProps} from "../entity/user.props";
import {User} from "../entity/user.entity";
import {RegisterUserContract} from "../repository/register-user.contract";
import {Account} from "../../../accounts/domain/entity/account.entity";
import {
  CreateAccountContract
} from "../../../accounts/domain/repository/account.contracts";

export class RegisterUserUseCase {
  constructor(
    private readonly users: RegisterUserContract,
    private readonly accounts: CreateAccountContract,
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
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
    await user.dispatchEvents(this.dispatcher);
    await account.dispatchEvents(this.dispatcher);
  }

}
