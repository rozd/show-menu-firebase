import {InfrastructureEvent} from "../../../../core/events/event-base";

export class UserCreatedEvent extends InfrastructureEvent<UserCreatedEventPayload> {
  constructor(payload: UserCreatedEventPayload) {
    super("user.created", payload);
  }
}

export interface UserCreatedEventPayload {
  userId: string;
  email?: string;
}
