import {
  UserCreatedInfrastructureEvent
} from "../../infrastructure/event/user-created.infrastructure-event";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {UserId} from "../../domain/entity/user.entity";
import {RegisterUserUseCase} from "../../domain/usecase/register-user.usecase";
import {Handler} from "../../../../../lib/ddd/commands/handler.base";

export class UserCreatedHandler extends Handler implements InfrastructureEventHandler<UserCreatedInfrastructureEvent> {
  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => RegisterUserUseCase,
  ) {
    super();
  }

  async handle(event: UserCreatedInfrastructureEvent): Promise<void> {
    return this.unitOfWork.perform(async (transaction, registry) => {
      const useCase = this.useCaseFactory(transaction, registry);
      return await useCase.execute({
        userId: new UserId(event.payload.userId),
        email: event.payload.email || null,
      });
    });
  }

}
