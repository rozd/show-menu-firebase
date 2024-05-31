import {UserSignUpUseCase} from "../../domain/usecase/user-signup.usecase";
import {
  UserCreatedInfrastructureEvent
} from "../../infrastructure/event/user-created.infrastructure-event";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";

export class UserCreatedHandler implements InfrastructureEventHandler<UserCreatedInfrastructureEvent> {
  constructor(
    private readonly useCase: UserSignUpUseCase,
  ) {
  }

  async handle(event: UserCreatedInfrastructureEvent): Promise<void> {
    await this.useCase.execute({...event.payload,
      email: event.payload.email || null,
    });
  }

}
