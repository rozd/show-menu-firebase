import {UserSignupEvent} from "../../../users/domain/event/user-signup.event";
import {
  CreateAccountOnUserSignupUseCase
} from "../../domain/usecase/create-account-on-user-signup.usecase";

export class UserSignupHandler {
  constructor(
    private useCase: CreateAccountOnUserSignupUseCase
  ) {
  }

  async handle(event: UserSignupEvent): Promise<void> {
    await this.useCase.execute({
      creator: event.payload.userId
    });
  }

}
