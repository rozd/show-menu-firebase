import {DomainEventRegistry} from "../ddd/events/domain-event-registry";
import {DomainEventType} from "../ddd/events/domain-event.contract";

export interface UnitOfWork<Transaction, EventType extends DomainEventType> {

  perform<T>(
    work: (
      transaction: Transaction,
      registry: DomainEventRegistry<EventType>,
    ) => Promise<T>,
  ): Promise<T>;

}
