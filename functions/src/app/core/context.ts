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
import {FirestoreTransactionManager} from "./transactions/transaction.manager";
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
import {
  CreateFeatureUseCase
} from "../modules/plans/domain/usecase/create-feature.usecase";
import {
  DomainEventDispatcher
} from "../../lib/ddd/events/domain-event-dispatcher.contract";
import {
  FeatureEventType
} from "../modules/plans/domain/event/feature.event-type";
import {
  UpdateFeatureUseCase
} from "../modules/plans/domain/usecase/update-feature.usecase";
import {PlanMapper} from "../modules/plans/application/mapper/plan.mapper";
import {
  FirestorePlanRepository
} from "../modules/plans/infrastructure/repository/impl/firestore.plan.repository";
import {PlanService} from "../modules/plans/application/service/plan.service";
import {
  CreatePlanUseCase
} from "../modules/plans/domain/usecase/create-plan.usecase";
import {PlanEventType} from "../modules/plans/domain/event/plan.event-type";
import {
  ActivatePlanUseCase
} from "../modules/plans/domain/usecase/activate-plan.usecase";
import {
  FetchPlanUseCase
} from "../modules/plans/domain/usecase/fetch-plan.usecase";
import {
  AddPlanFeatureUseCase
} from "../modules/plans/domain/usecase/add-plan-feature.usecase";
import {
  RemovePlanFeatureUseCase
} from "../modules/plans/domain/usecase/remove-plan-feature.usecase";
import {
  DeactivatePlanUseCase
} from "../modules/plans/domain/usecase/deactivate-plan.usecase";
import {
  UpdatePlanUseCase
} from "../modules/plans/domain/usecase/update-plan.usecase";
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
  PurchaseSubscriptionUseCase
} from "../modules/subscriptions/domain/usecase/purchase-subscription.usecase";
import {
  OrderService
} from "../modules/subscriptions/infrastructure/service/order.service";
import {
  LiqPayPaymentGateway
} from "../modules/subscriptions/infrastructure/service/liqpay/liqpay.payment-gateway";
import {
  PaymentService
} from "../modules/subscriptions/infrastructure/service/payment.service";
import {DomainEventType} from "./events/domain-event-type";
import {
  PaymentStatusUpdateUseCase
} from "../modules/subscriptions/domain/usecase/payment-status-update.usecase";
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

export const dispatcher = new EventEmitter2EventDispatcher();

export const infrastructureDispatcher = new InfrastructureEventDispatcher();
export const broker = new EventBroker(infrastructureDispatcher);

export const transactions = new FirestoreTransactionManager();

export const accountMapper = new AccountMapper();
export const accountRepository = new FirestoreAccountRepository(
  accountMapper
);
export const accountService = new AccountService(accountRepository);

export const userRepository = new FirestoreUserRepository();
export const userService = new UserService(userRepository, transactions);
export const userRegisterService = new RegisterUserService(userRepository, accountRepository, transactions);

// MARK: - Feature

export const featureMapper = new FeatureMapper();
export const featureRepository = new FirestoreFeatureRepository(featureMapper);
export const featureService = new FeatureService(featureRepository);

export const createFeatureUseCase = new CreateFeatureUseCase(
  featureService,
  dispatcher as DomainEventDispatcher<FeatureEventType>,
);
export const updateFeatureUseCase = new UpdateFeatureUseCase(
  featureService,
  dispatcher as DomainEventDispatcher<FeatureEventType>,
);

// MARK: - Plan

export const planMapper = new PlanMapper();
export const planRepository = new FirestorePlanRepository(planMapper);
export const planService = new PlanService(planRepository);

export const fetchPlanUseCase = new FetchPlanUseCase(
  planService,
  dispatcher as DomainEventDispatcher<PlanEventType>,
);
export const createPlanUseCase = new CreatePlanUseCase(
  planService,
  dispatcher as DomainEventDispatcher<PlanEventType>,
);
export const updatePlanUseCase = new UpdatePlanUseCase(
  planService,
  dispatcher as DomainEventDispatcher<PlanEventType>,
);
export const activatePlanUseCase = new ActivatePlanUseCase(
  planService,
  dispatcher as DomainEventDispatcher<PlanEventType>,
);
export const deactivatePlanUseCase = new DeactivatePlanUseCase(
  planService,
  dispatcher as DomainEventDispatcher<PlanEventType>,
);
export const addPlanFeatureUseCase = new AddPlanFeatureUseCase(
  planService,
  dispatcher as DomainEventDispatcher<PlanEventType>,
);
export const removePlanFeatureUseCase = new RemovePlanFeatureUseCase(
  planService,
  dispatcher as DomainEventDispatcher<PlanEventType>,
);

// MARK: - CheckoutSession

export const checkoutSessionMapper = new CheckoutSessionMapper();
export const checkoutSessionRepository = new FirestoreCheckoutSessionRepository(checkoutSessionMapper);

// MARK: - Invoice

export const invoiceMapper = new InvoiceMapper();
export const invoiceRepository = new FirestoreInvoiceRepository(invoiceMapper);
export const invoiceService = new InvoiceService(invoiceRepository);

// MARK: - PaymentTransaction

export const paymentTransactionMapper = new PaymentTransactionMapper();
export const paymentTransactionRepository = new FirestorePaymentTransactionRepository(paymentTransactionMapper);

// MARK: - PaymentStatusUpdate

export const paymentStatusUpdateMapper = new PaymentStatusUpdateMapper();
export const paymentStatusUpdateRepository = new FirestorePaymentStatusUpdateRepository(paymentStatusUpdateMapper);

// MARK: - Order

export const orderMapper = new OrderMapper();
export const orderRepository = new FirestoreOrderRepository(orderMapper);
export const orderService = new OrderService(
  orderRepository,
  checkoutSessionRepository,
  paymentTransactionRepository,
  paymentStatusUpdateRepository,
  transactions,
);

// MARK: - Subscription

export const paymentGateway = new LiqPayPaymentGateway();
export const paymentService = new PaymentService(paymentGateway);

export const purchaseSubscriptionUseCase = new PurchaseSubscriptionUseCase(
  accountService,
  planService,
  orderService,
  invoiceService,
  paymentService,
  dispatcher as DomainEventDispatcher<DomainEventType>,
);
export const paymentStatusRepository = new PaymentStatusUpdateUseCase(
  invoiceService,
  orderService,
  orderService,
  orderService,
  paymentService,
  dispatcher as DomainEventDispatcher<DomainEventType>,
);
