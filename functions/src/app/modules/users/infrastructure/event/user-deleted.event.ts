import {
  InfrastructureEventType
} from "../../../../core/events/infrastructure-event-type";
import {
  InfrastructureEvent
} from "../../../../../lib/ddd/events/infrastructure-event.contract";

export class UserDeletedInfrastructureEvent extends InfrastructureEvent<InfrastructureEventType, UserDeletedEventPayload>{
  constructor(payload: UserDeletedEventPayload) {
    super("user.deleted", payload);
  }
}

export interface UserDeletedEventPayload {
  userId: string;
}
