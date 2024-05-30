import {IEvent} from "./event.contract";

// export interface EventHandler<EventType, EventPayload, Event extends IEvent<EventType, EventPayload>> {
//   handle(event: Event): Promise<void>
// }

export type EventHandler<EventType, EventPayload> = (event: IEvent<EventType, EventPayload>) => Promise<void>;
