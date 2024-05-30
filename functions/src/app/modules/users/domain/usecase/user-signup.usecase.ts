import {CreateUser} from "../repository/user-signup.contracts";
import {User, UserId} from "../entity/user.entity";
import {CreateUserProps} from "../entity/user.props";

export class UserSignUpUseCase {
  constructor(
    private readonly service: CreateUser
  ) {
  }

  async execute(props: CreateUserProps): Promise<void> {
    const user = User.create(new UserId(props.userId), {
      ...props,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    await this.service.createUser(user);
  }

}
