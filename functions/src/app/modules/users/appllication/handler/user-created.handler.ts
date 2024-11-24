import {
  UserCreatedInfrastructureEvent
} from "../../infrastructure/event/user-created.infrastructure-event";
import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {UserId} from "../../domain/entity/user.entity";
import {RegisterUserUseCase} from "../../domain/usecase/register-user.usecase";
import {Handler} from "../../../../../lib/ddd/commands/handler.base";
import {
  RegisterAdminUseCase
} from "../../domain/usecase/register-admin.usecase";
import {ADMIN_EMAILS} from "../constants";

export class UserCreatedHandler extends Handler implements InfrastructureEventHandler<UserCreatedInfrastructureEvent> {
  constructor(
    private readonly registerUserUseCaseFactory: (transaction: any, registry: any) => RegisterUserUseCase,
    private readonly registerAdminUseCaseFactory: (transaction: any, registry: any) => RegisterAdminUseCase,
  ) {
    super();
  }

  async handle(event: UserCreatedInfrastructureEvent): Promise<void> {
    if (event.payload.email && ADMIN_EMAILS.includes(event.payload.email)) {
      return this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.registerAdminUseCaseFactory(transaction, registry);
        return await useCase.execute({
          userId: new UserId(event.payload.userId),
          email: event.payload.email || null,
        });
      });
    }
    return this.unitOfWork.perform(async (transaction, registry) => {
      const useCase = this.registerUserUseCaseFactory(transaction, registry);
      return await useCase.execute({
        userId: new UserId(event.payload.userId),
        email: event.payload.email || null,
      });
    });
  }

}
