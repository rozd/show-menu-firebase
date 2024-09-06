import {
  CheckoutSessionRepository
} from "../repository/checkout-session.repository";
import {
  DeleteCheckoutSessionContract,
  FetchCheckoutSessionContract,
  FindPendingCheckoutSessionContract,
  SaveCheckoutSessionContract
} from "../../domain/repository/order.contracts";
import {OrderId} from "../../domain/entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";

export class CheckoutSessionService implements
  FetchCheckoutSessionContract,
  SaveCheckoutSessionContract,
  DeleteCheckoutSessionContract,
  FindPendingCheckoutSessionContract
{
  constructor(
    private readonly repository: CheckoutSessionRepository,
    private readonly transaction: any,
  ) {
  }

  fetchCheckoutSession(accountId: AccountId, orderId: OrderId): Promise<CheckoutSession | null> {
    return this.repository.fetch(orderId, accountId, this.transaction);
  }

  saveCheckoutSession(session: CheckoutSession): Promise<void> {
    return this.repository.update(session, session.accountId, this.transaction);
  }

  deleteCheckoutSession(session: CheckoutSession): Promise<void> {
    return this.repository.delete(session, session.accountId, this.transaction);
  }

  findPendingCheckoutSession(accountId: AccountId): Promise<CheckoutSession[]> {
    return this.repository.findByField("status", "==", "pending", accountId);
  }

}
