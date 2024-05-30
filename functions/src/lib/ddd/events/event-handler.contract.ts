import {IEvent} from "./event.contract";

export type EventHandler<EventType, EventPayload> = (event: IEvent<EventType, EventPayload>) => Promise<void>;
