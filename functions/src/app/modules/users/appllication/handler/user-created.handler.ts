import {
  UserCreatedInfrastructureEvent
} from "../../infrastructure/event/user-created.infrastructure-event";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {UserId} from "../../domain/entity/user.entity";
import {
  RegisterUserUseCase
} from "../../domain/usecase/register-user-use.case";

export class UserCreatedHandler implements InfrastructureEventHandler<UserCreatedInfrastructureEvent> {
  constructor(
    private readonly useCase: RegisterUserUseCase,
  ) {
  }

  async handle(event: UserCreatedInfrastructureEvent): Promise<void> {
    await this.useCase.execute({
      userId: new UserId(event.payload.userId),
      email: event.payload.email || null,
    });
  }

}
