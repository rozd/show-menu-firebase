import {
  InfrastructureEvent
} from "../../../../../lib/ddd/events/infrastructure-event.contract";
import {
  InfrastructureEventType
} from "../../../../core/events/infrastructure-event-type";
import {AccountId} from "../../domain/entity/account.entity";

export class AccountCreatedInfrastructureEvent extends InfrastructureEvent<InfrastructureEventType, AccountCreatedEventPayload>{
  constructor(payload: AccountCreatedEventPayload) {
    super("account.created", payload);
  }
}

export interface AccountCreatedEventPayload {
  accountId: AccountId;
}
