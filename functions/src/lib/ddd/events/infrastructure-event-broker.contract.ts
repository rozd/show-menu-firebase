import {InfrastructureEvent,} from "./infrastructure-event.contract";
import {
  InfrastructureEventType
} from "../../../app/core/events/infrastructure-event-type";

export abstract class InfrastructureEventBroker {
  protected constructor(
    protected dispatcher: InfrastructureEventDispatcher,
  ) {
    dispatcher.setEventReceiver(this.onInjectedEvent.bind(this));
  }

  abstract listen<TypeT extends InfrastructureEventType>(
    handler: (event: InfrastructureEvent<TypeT, any>) => Promise<void>,
  ): Subscription

  abstract onInjectedEvent(event: InfrastructureEvent<any, any>): Promise<void>
}

export class Subscription {
  constructor(protected readonly onCancel: () => void) {}

  cancel(): void {
    this.onCancel();
  }
}

export class InfrastructureEventDispatcher {

  async dispatch<EventT extends InfrastructureEvent<InfrastructureEventType, any>>(
    event: EventT,
  ): Promise<void> {
    return this.onEvent ? this.onEvent(event) : undefined;
  }

  protected onEvent: ((event: InfrastructureEvent<any, any>) => Promise<void>) | null = null
  setEventReceiver(onEvent: (event: InfrastructureEvent<any, any>) => Promise<void>): void {
    this.onEvent = onEvent;
  }

}
