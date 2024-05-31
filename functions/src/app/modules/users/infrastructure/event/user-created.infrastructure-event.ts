import {
  InfrastructureEventType
} from "../../../../core/events/infrastructure-event-type";
import {
  InfrastructureEvent
} from "../../../../../lib/ddd/events/infrastructure-event.contract";

export class UserCreatedInfrastructureEvent extends InfrastructureEvent<InfrastructureEventType, UserCreatedEventPayload>{
  constructor(payload: UserCreatedEventPayload) {
    super("user.created", payload);
  }
}

export interface UserCreatedEventPayload {
  userId: string;
  email?: string;
}
