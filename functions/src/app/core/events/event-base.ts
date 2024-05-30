import {IEvent} from "../../../lib/ddd/events/event.contract";
import {DomainEventType, InfrastructureEventType} from "./event-type";

export class DomainEvent<Payload> implements IEvent<DomainEventType, Payload> {
  constructor(
    public readonly type: DomainEventType,
    public readonly payload: Payload,
  ) {
  }
}

export class InfrastructureEvent<Payload> implements IEvent<InfrastructureEventType, Payload> {
  constructor(
    public readonly type: InfrastructureEventType,
    public readonly payload: Payload,
  ) {
  }
}
