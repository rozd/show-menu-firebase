import {RequestContext} from "../../middleware/express-context";
import {randomUUID} from "crypto";

type CommandMetadata = {
  readonly correlationId: string;
  readonly causationId?: string;
  readonly timestamp: number;
  readonly userId?: string;
}

export abstract class Command {
  readonly id: string;
  readonly metadata: CommandMetadata;

  protected constructor() {
    const ctx = RequestContext.currentContext;
    this.id = randomUUID();
    this.metadata = {
      correlationId: ctx?.req.requestId,
      userId: ctx?.req.user?.uid,
      timestamp: Date.now(),
    };
  }

}
