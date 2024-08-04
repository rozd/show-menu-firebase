import {Timestamp} from "firebase-admin/firestore";

export interface ModelBase {
  id: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
