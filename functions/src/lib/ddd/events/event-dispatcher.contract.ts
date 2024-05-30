import {IEvent} from "./event.contract";
import {EventHandler} from "./event-handler.contract";

export interface EventDispatcher<EventType extends string | symbol> {
  dispatch<Payload>(event: IEvent<EventType, Payload>): Promise<void>;
  addHandler<Payload>(type: EventType, handler: EventHandler<EventType, Payload>): void;
  removeHandler(type: EventType, handler: EventHandler<EventType, any>): void;
}
