import {InfrastructureEvent} from "./infrastructure-event.contract";
import {InfrastructureEventType} from "../../../app/core/events/infrastructure-event-type";

export interface InfrastructureEventHandler<EventT extends InfrastructureEvent<InfrastructureEventType, any>> {

  handle(event: EventT): Promise<void>;

}
