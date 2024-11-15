import {Timestamp} from "firebase-admin/firestore";

// TODO: rename to DataObject
export interface ModelBase {
  id: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
