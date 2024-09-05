import {randomUUID} from "crypto";

type HandlerMetadata = {
  readonly causationId?: string;
  readonly timestamp: number;
}

export abstract class Handler {
  readonly id: string;
  readonly metadata: HandlerMetadata;

  protected constructor() {
    this.id = randomUUID();
    this.metadata = {
      timestamp: Date.now(),
    };
  }

}
