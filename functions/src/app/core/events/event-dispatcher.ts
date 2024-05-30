import {
  EventDispatcher
} from "../../../lib/ddd/events/event-dispatcher.contract";
import {EventType} from "./event-type";
import {IEvent} from "../../../lib/ddd/events/event.contract";
import {EventEmitter2} from "eventemitter2";
import {EventHandler} from "../../../lib/ddd/events/event-handler.contract";

export class EventEmitter2EventDispatcher implements EventDispatcher<EventType> {
  constructor() {
    this.eventEmitter = new EventEmitter2({
      delimiter: ".",
    });
  }

  private readonly eventEmitter: EventEmitter2;

  async dispatch<EventPayload>(
    event: IEvent<EventType, EventPayload>,
  ): Promise<void> {
    this.eventEmitter.emit(event.type, event);
  }

  addHandler<EventPayload>(
    type: EventType,
    handler: (event: IEvent<EventType, EventPayload>) => Promise<void>,
  ): void {
    this.eventEmitter.on(type, handler);
  }

  removeHandler(
    type: EventType,
    handler: EventHandler<EventType, any>,
  ): void {
    this.eventEmitter.off(type, handler);
  }
}
