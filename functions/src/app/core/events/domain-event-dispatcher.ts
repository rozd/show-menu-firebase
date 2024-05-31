import {
  DomainEventDispatcher
} from "../../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "./domain-event-type";
import {DomainEvent} from "../../../lib/ddd/events/domain-event.contract";
import {EventEmitter2} from "eventemitter2";

export class EventEmitter2EventDispatcher implements DomainEventDispatcher<DomainEventType> {
  constructor() {
    this.eventEmitter = new EventEmitter2({
      delimiter: ".",
    });
  }

  private readonly eventEmitter: EventEmitter2;

  async dispatch<EventPayload>(
    event: DomainEvent<DomainEventType, EventPayload>,
  ): Promise<void> {
    this.eventEmitter.emit(event.type, event);
  }

  addListener<EventPayload>(
    type: DomainEventType,
    listener: (event: DomainEvent<DomainEventType, EventPayload>) => Promise<void>,
  ): void {
    this.eventEmitter.on(type, listener);
  }

  removeListener(
    type: DomainEventType,
    listener: (event: DomainEvent<DomainEventType, any>) => Promise<void>,
  ): void {
    this.eventEmitter.off(type, listener);
  }
}
