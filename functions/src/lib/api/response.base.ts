import { IdResponse } from "./id.response.dto";
import {EntityId} from "../ddd/entity/entity";

export interface BaseResponseProps {
  id: EntityId;
  createdAt: Date;
  updatedAt: Date;
}

export class ResponseBase extends IdResponse {
  constructor(props: BaseResponseProps) {
    super(props.id);
    this.createdAt = new Date(props.createdAt).toISOString();
    this.updatedAt = new Date(props.updatedAt).toISOString();
  }

  readonly createdAt: string;

  readonly updatedAt: string;
}
