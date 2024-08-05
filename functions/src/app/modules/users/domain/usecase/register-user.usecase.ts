import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {RegisterUserParams} from "../entity/user.props";
import {User} from "../entity/user.entity";
import {RegisterUserContract} from "../repository/register-user.contract";
import {Account} from "../../../accounts/domain/entity/account.entity";

export class RegisterUserUseCase {
  constructor(
    private readonly service: RegisterUserContract,
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
  ) {
  }

  async execute(params: RegisterUserParams): Promise<void> {
    const account = Account.create(
      params.userId,
    );

    const user = User.register(
      params,
      account.id
    );

    await this.service.registerUser(user, account);
    await user.dispatchEvents(this.dispatcher);
    await account.dispatchEvents(this.dispatcher);
  }

}
