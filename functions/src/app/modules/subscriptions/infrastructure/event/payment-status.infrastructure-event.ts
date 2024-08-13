import {
  InfrastructureEvent
} from "../../../../../lib/ddd/events/infrastructure-event.contract";
import {
  InfrastructureEventType
} from "../../../../core/events/infrastructure-event-type";

export class PaymentStatusInfrastructureEvent extends InfrastructureEvent<InfrastructureEventType, PaymentStatusEventPayload>{
  constructor(payload: PaymentStatusEventPayload) {
    super("payment-status.updated", payload);
  }
}

export interface PaymentStatusEventPayload {
  params: any;
}
