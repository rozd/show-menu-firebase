import {EntityId} from "../ddd/entity/entity";

export class IdResponse {
  constructor(id: EntityId) {
    this.id = id.value;
  }

  readonly id: string;
}
