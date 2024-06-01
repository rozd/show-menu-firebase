import {
  InfrastructureEventHandler
} from "../../../../../lib/ddd/events/infrastructure-event-handler.contract";
import {
  UserDeletedInfrastructureEvent
} from "../../infrastructure/event/user-deleted.event";

export class UserDeletedHandler implements InfrastructureEventHandler<UserDeletedInfrastructureEvent> {
  constructor(
    private readonly useCase: DeleteUserUsecase,
  ) {
  }

  async handle(event: UserDeletedInfrastructureEvent): Promise<void> {
    const {userId} = event.payload;
    await this.useCase.execute(userId);
  }
}
