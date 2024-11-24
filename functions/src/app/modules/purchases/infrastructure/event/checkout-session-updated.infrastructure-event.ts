import {
  InfrastructureEvent
} from "../../../../../lib/ddd/events/infrastructure-event.contract";
import {
  InfrastructureEventType
} from "../../../../core/events/infrastructure-event-type";
import {CheckoutSession} from "../../domain/type/checkout-session.type";

export class CheckoutSessionUpdatedInfrastructureEvent extends InfrastructureEvent<InfrastructureEventType, CheckoutSessionUpdatedEventPayload>{
  constructor(payload: CheckoutSessionUpdatedEventPayload) {
    super("checkout-session.updated", payload);
  }
}

export interface CheckoutSessionUpdatedEventPayload {
  accountId: string;
  invoiceId: string;
  session: CheckoutSession;
}
