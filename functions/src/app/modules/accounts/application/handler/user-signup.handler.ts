import {UserSignUpEvent} from "../../../users/domain/event/user-sign-up.event";
import {
  CreateAccountOnUserSignupUseCase
} from "../../domain/usecase/create-account-on-user-signup.usecase";

export class UserSignupHandler {
  constructor(
    private useCase: CreateAccountOnUserSignupUseCase
  ) {
  }

  async handle(event: UserSignUpEvent): Promise<void> {
    await this.useCase.execute({
      creator: event.payload.userId
    });
  }

}
