import {
  DeleteCheckoutSessionContract,
  FetchCheckoutSessionContract,
  FetchOrderContract,
  FindPendingCheckoutSessionContract,
  SaveCheckoutSessionContract,
  SaveOrderContract, UpdateOrderContract
} from "../../domain/repository/order.contracts";
import {OrderRepository} from "../repository/order.repository";
import {Order, OrderId} from "../../domain/entity/order.entity";
import {CheckoutSession} from "../../domain/entity/checkout-session.enitity";
import {
  CheckoutSessionRepository
} from "../repository/checkout-session.repository";
import {
  TransactionManager
} from "../../../../core/transactions/transaction.manager";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {
  FetchPaymentTransactionContract,
  SavePaymentTransactionContract,
  UpdatePaymentTransactionContract
} from "../../domain/repository/payment-transaction.contracts";
import {
  PaymentTransaction,
  PaymentTransactionId
} from "../../domain/entity/payment-transaction.entity";
import {
  PaymentTransactionRepository
} from "../repository/payment-transaction.repository";
import {
  FetchPaymentStatusUpdateContract,
  SavePaymentStatusUpdateContract
} from "../../domain/repository/payment-status-update.contracts";
import {
  PaymentStatusUpdate,
  PaymentStatusUpdateId
} from "../../domain/entity/payment-status-update.entity";
import {
  PaymentStatusUpdateRepository
} from "../repository/payment-status-update.repository";

export class OrderService implements FetchOrderContract,
  SaveOrderContract,
  UpdateOrderContract,
  FetchCheckoutSessionContract,
  SaveCheckoutSessionContract,
  DeleteCheckoutSessionContract,
  FindPendingCheckoutSessionContract,
  SavePaymentTransactionContract,
  UpdatePaymentTransactionContract,
  FetchPaymentTransactionContract,
  SavePaymentStatusUpdateContract,
  FetchPaymentStatusUpdateContract {
  constructor(
    private readonly orders: OrderRepository,
    private readonly sessions: CheckoutSessionRepository,
    private readonly paymentTransactions: PaymentTransactionRepository,
    private readonly paymentStatusUpdates: PaymentStatusUpdateRepository,
    private readonly transactions: TransactionManager,
  ) {
  }

  fetchOrder(accountId: AccountId, orderId: OrderId): Promise<Order | null> {
    return this.orders.fetch(orderId, accountId);
  }

  saveOrder(order: Order, session: CheckoutSession): Promise<void> {
    return this.transactions.transaction(async (t) => {
      await this.sessions.updateInTransaction(session, order.accountId, t);
      await this.orders.insertInTransaction(order, order.accountId, t);
    });
  }

  updateOrder(order: Order): Promise<void> {
    return this.orders.update(order, order.accountId);
  }

  // MARK: - Checkout Session

  fetchCheckoutSession(order: Order): Promise<CheckoutSession | null> {
    return this.sessions.fetch(order.id, order.accountId);
  }

  saveCheckoutSession(session: CheckoutSession): Promise<void> {
    return this.sessions.update(session, session.accountId);
  }

  findPendingCheckoutSession(accountId: AccountId): Promise<CheckoutSession[]> {
    return this.sessions.findByField("status", "==", "pending", accountId);
  }

  deleteCheckoutSession(session: CheckoutSession): Promise<boolean> {
    return this.sessions.delete(session, session.accountId);
  }

  // MARK: - Payment Transaction

  savePaymentTransaction(
    order: Order,
    transaction: PaymentTransaction,
    session: CheckoutSession | null,
  ): Promise<any> {
    return this.transactions.transaction(async (t) => {
      await this.orders.updateInTransaction(order, order.accountId, t);
      await this.paymentTransactions.insertInTransaction(transaction, {
        accountId: order.accountId,
        orderId: order.id
      }, t);
      if (session) {
        await this.sessions.updateInTransaction(session, order.accountId, t);
      }
    });
  }

  updatePaymentTransaction(
    order: Order,
    transaction: PaymentTransaction,
    session: CheckoutSession | null,
  ): Promise<any> {
    return this.transactions.transaction(async (t) => {
      await this.orders.updateInTransaction(order, order.accountId, t);
      await this.paymentTransactions.updateInTransaction(transaction, {
        accountId: order.accountId,
        orderId: order.id
      }, t);
      if (session) {
        await this.sessions.updateInTransaction(session, order.accountId, t);
      }
    });
  }

  fetchPaymentTransaction(
    order: Order,
    id: PaymentTransactionId,
  ): Promise<PaymentTransaction | null> {
    return this.paymentTransactions.fetch(id, {
      accountId: order.accountId,
      orderId: order.id
    });
  }

  // MARK: - Payment Status Update

  savePaymentStatusUpdate(
    order: Order,
    update: PaymentStatusUpdate,
  ): Promise<any> {
    return this.transactions.transaction(async (t) => {
      await this.orders.updateInTransaction(order, order.accountId, t);
      await this.paymentStatusUpdates.insertInTransaction(update, {
        accountId: order.accountId,
        orderId: order.id,
        transactionId: update.transactionId,
      }, t);
    });
  }

  fetchPaymentStatusUpdate(
    id: PaymentStatusUpdateId,
    accountId: AccountId,
    orderId: OrderId,
    transactionId: PaymentTransactionId,
  ): Promise<PaymentStatusUpdate | null> {
    return this.paymentStatusUpdates.fetch(id, {
      accountId: accountId,
      orderId: orderId,
      transactionId: transactionId
    });
  }
}
