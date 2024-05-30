import {UserCreatedEvent} from "../../infrastructure/event/user-created.event";
import {UserSignUpUseCase} from "../../domain/usecase/user-signup.usecase";

export class UserCreatedHandler {
  constructor(
    private readonly useCase: UserSignUpUseCase,
  ) {
  }

  public async handle(event: UserCreatedEvent): Promise<void> {
    await this.useCase.execute({...event.payload,
      email: event.payload.email || null,
    });
  }
}
