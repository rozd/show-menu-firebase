import {EventEmitter2EventDispatcher} from "./events/domain-event-dispatcher";
import {
  UserService
} from "../modules/users/infrastructure/service/user.service";
import {
  FirestoreUserRepository
} from "../modules/users/infrastructure/repository/impl/firestore.user.repository";
import {
  AccountService
} from "../modules/accounts/infrastructure/service/account.service";
import {
  FirestoreAccountRepository
} from "../modules/accounts/infrastructure/repository/impl/firestore.account.repository";
import {
  InfrastructureEventDispatcher
} from "../../lib/ddd/events/infrastructure-event-broker.contract";
import {EventBroker} from "./events/infrastructure-event-broker";
import {
  RegisterUserService
} from "../modules/users/infrastructure/service/register-user.service";
import {
  FirestoreFeatureRepository
} from "../modules/plans/infrastructure/repository/impl/firestore.feature.repository";
import {
  FeatureMapper
} from "../modules/plans/application/mapper/feature.mapper";
import {
  FeatureService
} from "../modules/plans/application/service/feature.service";
import {PlanMapper} from "../modules/plans/application/mapper/plan.mapper";
import {
  FirestorePlanRepository
} from "../modules/plans/infrastructure/repository/impl/firestore.plan.repository";
import {PlanService} from "../modules/plans/application/service/plan.service";
import {
  AccountMapper
} from "../modules/accounts/application/mapper/account.mapper";
import {
  OrderMapper
} from "../modules/subscriptions/application/mapper/order.mapper";
import {
  FirestoreOrderRepository
} from "../modules/subscriptions/infrastructure/repository/impl/firestore.order.repository";
import {
  CheckoutSessionMapper
} from "../modules/subscriptions/application/mapper/checkout-session.mapper";
import {
  FirestoreCheckoutSessionRepository
} from "../modules/subscriptions/infrastructure/repository/impl/firestore.checkout-session.repository";
import {
  OrderService
} from "../modules/subscriptions/infrastructure/service/order.service";
import {
  LiqPayPaymentGateway
} from "../modules/subscriptions/infrastructure/service/liqpay/liqpay.payment-gateway";
import {
  PaymentService
} from "../modules/subscriptions/infrastructure/service/payment.service";
import {
  FirestoreInvoiceRepository
} from "../modules/subscriptions/infrastructure/repository/impl/firestore.invoice.repository";
import {
  InvoiceMapper
} from "../modules/subscriptions/application/mapper/invoice.mapper";
import {
  InvoiceService
} from "../modules/subscriptions/infrastructure/service/invoice.service";
import {
  FirestorePaymentTransactionRepository
} from "../modules/subscriptions/infrastructure/repository/impl/firestore.payment-transaction.repository";
import {
  PaymentTransactionMapper
} from "../modules/subscriptions/application/mapper/payment-transaction.mapper";
import {
  PaymentStatusUpdateMapper
} from "../modules/subscriptions/application/mapper/payment-status-update.mapper";
import {
  FirestorePaymentStatusUpdateRepository
} from "../modules/subscriptions/infrastructure/repository/impl/firestore.payment-status-update.repository";
import {
  SubscriptionMapper
} from "../modules/subscriptions/application/mapper/subscription.mapper";
import {
  FirestoreUnitOfWork
} from "../../lib/unit-of-work/firestore.unit-of-work";
import {
  FirestoreTransactionUnitOfWork
} from "../../lib/unit-of-work/firestore.transaction.unit-of-work";
import {UserMapper} from "../modules/users/appllication/mapper/user.mapper";
import {
  FirestoreUserRoleRepository
} from "../modules/users/infrastructure/repository/impl/firestore.user-role.repository";
import {
  UserRoleMapper
} from "../modules/users/appllication/mapper/user-role.mapper";
import {DomainEventType} from "./events/domain-event-type";

export const dispatcher = new EventEmitter2EventDispatcher();

export const unitOfWorkFactory: () => FirestoreUnitOfWork<DomainEventType> = () => new FirestoreTransactionUnitOfWork(dispatcher);

export const infrastructureDispatcher = new InfrastructureEventDispatcher();
export const broker = new EventBroker(infrastructureDispatcher);

export const accountMapper = new AccountMapper();
export const accountRepository = new FirestoreAccountRepository(
  accountMapper
);
export const accountServiceFactory = (transaction: any) => new AccountService(accountRepository, transaction);

export const userMapper = new UserMapper();
export const userRepository = new FirestoreUserRepository(userMapper);
export const userRoleMapper = new UserRoleMapper();
export const userRoleRepository = new FirestoreUserRoleRepository(userRoleMapper);
export const userService = (transaction: any) => new UserService(userRepository, userRoleRepository, transaction);
export const userRegisterService = (transaction: any) => new RegisterUserService(userRepository, userRoleRepository, transaction);

// MARK: - Feature

export const featureMapper = new FeatureMapper();
export const featureRepository = new FirestoreFeatureRepository(featureMapper);
export const featureService = (transaction: any) => new FeatureService(featureRepository, transaction);

// MARK: - Plan

export const planMapper = new PlanMapper();
export const planRepository = new FirestorePlanRepository(planMapper);
export const planService = (transaction: any) => new PlanService(planRepository, transaction);

// MARK: - CheckoutSession

export const checkoutSessionMapper = new CheckoutSessionMapper();
export const checkoutSessionRepository = new FirestoreCheckoutSessionRepository(checkoutSessionMapper);

// MARK: - Invoice

export const invoiceMapper = new InvoiceMapper();
export const invoiceRepository = new FirestoreInvoiceRepository(invoiceMapper);
export const invoiceService = (transaction: any) => new InvoiceService(invoiceRepository, transaction);

// MARK: - PaymentTransaction

export const paymentTransactionMapper = new PaymentTransactionMapper();
export const paymentTransactionRepository = new FirestorePaymentTransactionRepository(paymentTransactionMapper);

// MARK: - PaymentStatusUpdate

export const paymentStatusUpdateMapper = new PaymentStatusUpdateMapper();
export const paymentStatusUpdateRepository = new FirestorePaymentStatusUpdateRepository(paymentStatusUpdateMapper);

// MARK: - Order

export const orderMapper = new OrderMapper();
export const orderRepository = new FirestoreOrderRepository(orderMapper);
export const orderService = (transaction: any) => new OrderService(orderRepository, transaction);

// MARK: - Subscription

export const subscriptionMapper = new SubscriptionMapper()

export const paymentGateway = new LiqPayPaymentGateway();
export const paymentService = new PaymentService(paymentGateway);

