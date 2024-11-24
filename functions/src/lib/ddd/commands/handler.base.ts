import {randomUUID} from "crypto";
import context from "../../../app/core/context";
import {FirestoreUnitOfWork} from "../../unit-of-work/firestore.unit-of-work";
import {DomainEventType} from "../events/domain-event.contract";

type HandlerMetadata = {
  readonly causationId?: string;
  readonly timestamp: number;
}

export abstract class Handler {
  readonly id: string;
  readonly metadata: HandlerMetadata;

  readonly unitOfWork: FirestoreUnitOfWork<DomainEventType>;

  protected constructor() {
    this.unitOfWork = context().unitOfWorkFactory();
    this.id = randomUUID();
    this.metadata = {
      timestamp: Date.now(),
    };
  }

}
