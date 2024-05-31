import {
  InfrastructureEventBroker,
  InfrastructureEventDispatcher,
  Subscription
} from "../../../lib/ddd/events/infrastructure-event-broker.contract";
import {
  InfrastructureEvent,
  InfrastructureEventType
} from "../../../lib/ddd/events/infrastructure-event.contract";

export class EventBroker extends InfrastructureEventBroker {
  constructor(dispatcher: InfrastructureEventDispatcher) {
    super(dispatcher);
  }

  private _listener: ((event: InfrastructureEvent<any, any>) => Promise<void>) | null = null;

  listen<TypeT extends InfrastructureEventType>(
    listener: (event: InfrastructureEvent<TypeT, any>) => Promise<void>
  ): Subscription {

    // TODO: Integration with external services here, e.g. RabbitMQ, Kafka, etc.

    this._listener = listener;

    return new Subscription(() => {
      this._listener = null;
    });
  }

  async onInjectedEvent(event: InfrastructureEvent<any, any>): Promise<void> {
    if (!this._listener) {
      return;
    }
    return this._listener(event);
  }

}
