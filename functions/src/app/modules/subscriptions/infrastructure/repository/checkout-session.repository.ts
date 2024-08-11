import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";

export type CheckoutSessionRepository = RepositoryBase<CheckoutSession>
