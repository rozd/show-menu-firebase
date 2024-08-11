import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {CheckoutSession} from "../../../domain/entity/checkout-session.enitity";
import {CheckoutSessionModel} from "../../model/checkout-session.model";
import {CheckoutSessionRepository} from "../checkout-session.repository";

export class FirestoreCheckoutSessionRepository
  extends FirestoreRepositoryBase<CheckoutSession, CheckoutSessionModel>
  implements CheckoutSessionRepository
{
  get collection(): string {
    return "sessions";
  }

}
