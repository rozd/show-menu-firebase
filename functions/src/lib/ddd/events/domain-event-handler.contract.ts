import {DomainEvent, DomainEventType} from "./domain-event.contract";

export type DomainEventListener<EventT extends DomainEvent<DomainEventType, any>> = (event: EventT) => Promise<void>;

export interface DomainEventHandler<EventT extends DomainEvent<DomainEventType, any>> {

  handle(event: EventT): Promise<void>;

}
