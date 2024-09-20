import {RequestContext} from "../../middleware/express-context";
import {randomUUID} from "crypto";
import {FirestoreUnitOfWork} from "../../unit-of-work/firestore.unit-of-work";
import context from "../../../app/core/context";
import {DomainEventType} from "../events/domain-event.contract";

type CommandMetadata = {
  readonly correlationId: string;
  readonly causationId?: string;
  readonly timestamp: number;
  readonly userId?: string;
}

export abstract class Command {
  readonly id: string;
  readonly metadata: CommandMetadata;

  readonly unitOfWork: FirestoreUnitOfWork<DomainEventType>;

  protected constructor() {
    this.unitOfWork = context().unitOfWorkFactory();
    const ctx = RequestContext.currentContext;
    this.id = randomUUID();
    this.metadata = {
      correlationId: ctx?.req.requestId,
      userId: ctx?.req.user?.uid,
      timestamp: Date.now(),
    };
  }

}
