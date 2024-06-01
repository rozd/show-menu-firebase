import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {CreateUserProps} from "../entity/user.props";
import {User} from "../entity/user.entity";
import {RegisterUserContract} from "../repository/register-user.contract";
import {
  Account,
  AccountId
} from "../../../accounts/domain/entity/account.entity";

export class RegisterUserUseCase {
  constructor(
    private readonly service: RegisterUserContract,
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
  ) {
  }

  async execute(props: CreateUserProps): Promise<void> {
    const account = Account.create(
      AccountId.create(),
      {},
      props.userId,
    );

    const user = User.create(
      props.userId,
      {
        ...props,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      account.id
    );

    try {
      await this.service.registerUser(user, account);
      await user.dispatchEvents(this.dispatcher);
      await account.dispatchEvents(this.dispatcher);
    } catch (error) {
      throw error;
    }
  }

}
