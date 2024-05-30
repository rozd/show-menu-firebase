import {CreateUser} from "../repository/user-signup.contracts";
import {User, UserId} from "../entity/user.entity";
import {CreateUserProps} from "../entity/user.props";
import {
  EventDispatcher
} from "../../../../../lib/ddd/events/event-dispatcher.contract";
import {DomainEventType} from "../../../../core/events/event-type";

export class UserSignUpUseCase {
  constructor(
    private readonly service: CreateUser,
    private readonly dispatcher: EventDispatcher<DomainEventType>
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
