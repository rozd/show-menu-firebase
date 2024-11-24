import {DomainEvent, DomainEventType} from "./domain-event.contract";

export type DomainEventListener<EventT extends DomainEvent<DomainEventType, unknown>> = (event: EventT) => Promise<void>;

export interface DomainEventHandler<EventT extends DomainEvent<DomainEventType, unknown>> {

  handle(event: EventT): Promise<void>;

}
