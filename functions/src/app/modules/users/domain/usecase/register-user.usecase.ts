import {RegisterUserProps} from "../entity/user.props";
import {User} from "../entity/user.entity";
import {RegisterUserContract} from "../repository/register-user.contract";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class RegisterUserUseCase {
  constructor(
    private readonly users: RegisterUserContract,
    private readonly events: DomainEventRegistry<any>
  ) {
  }

  async execute(params: RegisterUserProps): Promise<void> {

    const user = User.register(
      params,
    );

    await this.users.registerUser(user);
    this.events.registerEvents(user.retrieveEvents());
  }

}
