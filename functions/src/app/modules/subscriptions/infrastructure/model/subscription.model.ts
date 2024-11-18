import {SubscriptionStatusUnion} from "../../domain/vo/subscription-status";
import {Timestamp} from "firebase-admin/firestore";
import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";

export interface SubscriptionModel extends ModelBase, ObjectLiteral {
  planId: string;
  orderId: string;
  accountId: string;
  status: SubscriptionStatusUnion;
  startedAt: Timestamp;
  expiresAt: Timestamp;

  suspensionReason: string | null;
  cancellationReason: string | null;
}
