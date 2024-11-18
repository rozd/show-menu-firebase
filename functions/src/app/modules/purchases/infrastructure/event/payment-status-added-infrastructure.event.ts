import {
  InfrastructureEvent
} from "../../../../../lib/ddd/events/infrastructure-event.contract";
import {
  InfrastructureEventType
} from "../../../../core/events/infrastructure-event-type";
import {PaymentStatus} from "../../domain/vo/payment-status.enum";

export class PaymentStatusAddedInfrastructureEvent extends InfrastructureEvent<InfrastructureEventType, PaymentStatusAddedEventPayload>{
  constructor(payload: PaymentStatusAddedEventPayload) {
    super("payment-status.added", payload);
  }
}

export interface PaymentStatusAddedEventPayload {
  invoiceId: string;
  status: PaymentStatus;
}
