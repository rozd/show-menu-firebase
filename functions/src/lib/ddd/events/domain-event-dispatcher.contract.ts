import {DomainEvent, DomainEventType} from "./domain-event.contract";
import {DomainEventListener} from "./domain-event-handler.contract";

export interface DomainEventDispatcher<EventType extends DomainEventType> {
  dispatch<Payload>(event: DomainEvent<EventType, Payload>): Promise<void>;
  addListener<Payload>(type: EventType, handler: DomainEventListener<DomainEvent<EventType, Payload>>): void;
  removeListener(type: EventType, handler: DomainEventListener<DomainEvent<EventType, any>>): void;
}
