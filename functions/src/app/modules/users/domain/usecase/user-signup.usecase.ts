import {CreateUser} from "../repository/user-signup.contracts";
import {User, UserId} from "../entity/user.entity";
import {CreateUserProps} from "../entity/user.props";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";

export class UserSignUpUseCase {
  constructor(
    private readonly service: CreateUser,
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
  ) {
  }

  async execute(props: CreateUserProps): Promise<void> {
    const user = User.create(new UserId(props.userId), {
      ...props,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    user.onSignUp()
    await this.service.createUser(user)
    await user.dispatchEvents(this.dispatcher)
  }

}
