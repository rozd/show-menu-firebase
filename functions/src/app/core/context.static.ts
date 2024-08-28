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
  FirestoreTransactionManager,
  TransactionManager
} from "./transactions/transaction.manager";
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
import {Mapper} from "../../lib/ddd/mapper/mapper.interface";
import {Account} from "../modules/accounts/domain/entity/account.entity";
import {
  AccountModel
} from "../modules/accounts/infrastructure/model/account.model";
import {
  AccountRepository
} from "../modules/accounts/infrastructure/repository/account.repository";
import {
  UserRepository
} from "../modules/users/infrastructure/repository/user.repository";
import {
  FeatureModel
} from "../modules/plans/infrastructure/model/feature.model";
import {Feature} from "../modules/plans/domain/entity/feature.entity";
import {
  FeatureRepository
} from "../modules/plans/infrastructure/repository/feature.repository";
import {PlanModel} from "../modules/plans/infrastructure/model/plan.model";
import {Plan} from "../modules/plans/domain/entity/plan.entity";
import {
  PlanRepository
} from "../modules/plans/infrastructure/repository/plan.repository";
import {
  CheckoutSessionModel
} from "../modules/subscriptions/infrastructure/model/checkout-session.model";
import {
  CheckoutSession
} from "../modules/subscriptions/domain/entity/checkout-session.enitity";
import {
  CheckoutSessionRepository
} from "../modules/subscriptions/infrastructure/repository/checkout-session.repository";
import {
  InvoiceModel
} from "../modules/subscriptions/infrastructure/model/invoice.model";
import {Invoice} from "../modules/subscriptions/domain/entity/invoice.entity";
import {
  InvoiceRepository
} from "../modules/subscriptions/infrastructure/repository/invoice.repository";
import {
  PaymentTransactionModel
} from "../modules/subscriptions/infrastructure/model/payment-transaction.model";
import {
  PaymentTransaction
} from "../modules/subscriptions/domain/entity/payment-transaction.entity";
import {
  PaymentTransactionRepository
} from "../modules/subscriptions/infrastructure/repository/payment-transaction.repository";
import {
  PaymentStatusUpdateModel
} from "../modules/subscriptions/infrastructure/model/payment-status-update.model";
import {
  PaymentStatusUpdate
} from "../modules/subscriptions/domain/entity/payment-status-update.entity";
import {
  PaymentStatusUpdateRepository
} from "../modules/subscriptions/infrastructure/repository/payment-status-update.repository";
import {
  OrderModel
} from "../modules/subscriptions/infrastructure/model/order.model";
import {Order} from "../modules/subscriptions/domain/entity/order.entity";
import {
  OrderRepository
} from "../modules/subscriptions/infrastructure/repository/order.repository";
import {
  PaymentGateway
} from "../modules/subscriptions/infrastructure/service/payment-gateway";
import {
  SubscriptionMapper
} from "../modules/subscriptions/application/mapper/subscription.mapper";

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

export const subscriptionMapper = new SubscriptionMapper()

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

let overriddenContext: Partial<typeof context> = {};
export function override(overrides: Partial<typeof context>) {
  overriddenContext = overrides;
}

export function reset() {
  overriddenContext = {};
}

export interface Context {
  dispatcher: DomainEventDispatcher<DomainEventType>;
  infrastructureDispatcher: InfrastructureEventDispatcher;
  broker: EventBroker;
  transactions: TransactionManager;

  accountMapper: Mapper<Account, AccountModel>;
  accountRepository: AccountRepository;
  accountService: AccountService;

  userRepository: UserRepository;
  userService: UserService;
  userRegisterService: RegisterUserService;

  featureMapper: Mapper<Feature, FeatureModel>;
  featureRepository: FeatureRepository;
  featureService: FeatureService;
  createFeatureUseCase: CreateFeatureUseCase;
  updateFeatureUseCase: UpdateFeatureUseCase;

  planMapper: Mapper<Plan, PlanModel>;
  planRepository: PlanRepository;
  planService: PlanService;
  fetchPlanUseCase: FetchPlanUseCase;
  createPlanUseCase: CreatePlanUseCase;
  updatePlanUseCase: UpdatePlanUseCase;
  activatePlanUseCase: ActivatePlanUseCase;
  deactivatePlanUseCase: DeactivatePlanUseCase;
  addPlanFeatureUseCase: AddPlanFeatureUseCase;
  removePlanFeatureUseCase: RemovePlanFeatureUseCase;

  checkoutSessionMapper: Mapper<CheckoutSession, CheckoutSessionModel>;
  checkoutSessionRepository: CheckoutSessionRepository;

  invoiceMapper: Mapper<Invoice, InvoiceModel>;
  invoiceRepository: InvoiceRepository;
  invoiceService: InvoiceService;

  paymentTransactionMapper: Mapper<PaymentTransaction, PaymentTransactionModel>;
  paymentTransactionRepository: PaymentTransactionRepository;

  paymentStatusUpdateMapper: Mapper<PaymentStatusUpdate, PaymentStatusUpdateModel>;
  paymentStatusUpdateRepository: PaymentStatusUpdateRepository;

  orderMapper: Mapper<Order, OrderModel>;
  orderRepository: OrderRepository;
  orderService: OrderService;

  paymentGateway: PaymentGateway;
  paymentService: PaymentService;
  purchaseSubscriptionUseCase: PurchaseSubscriptionUseCase;
  paymentStatusRepository: PaymentStatusUpdateUseCase;
}

const context = {
  dispatcher,
  infrastructureDispatcher,
  broker,
  transactions,
  accountMapper,
  accountRepository,
  accountService,
  userRepository,
  userService,
  userRegisterService,
  featureMapper,
  featureRepository,
  featureService,
  createFeatureUseCase,
  updateFeatureUseCase,
  planMapper,
  planRepository,
  planService,
  fetchPlanUseCase,
  createPlanUseCase,
  updatePlanUseCase,
  activatePlanUseCase,
  deactivatePlanUseCase,
  addPlanFeatureUseCase,
  removePlanFeatureUseCase,
  checkoutSessionMapper,
  checkoutSessionRepository,
  invoiceMapper,
  invoiceRepository,
  invoiceService,
  paymentTransactionMapper,
  paymentTransactionRepository,
  paymentStatusUpdateMapper,
  paymentStatusUpdateRepository,
  orderMapper,
  orderRepository,
  orderService,
  paymentGateway,
  paymentService,
  purchaseSubscriptionUseCase,
  paymentStatusRepository,
};

export default function() {
  return {
    ...context,
    ...overriddenContext,
  }
}

// export default function (): Context {
//   return {
//     dispatcher: overriddenContext.dispatcher || context.dispatcher,
//     infrastructureDispatcher: overriddenContext.infrastructureDispatcher || context.infrastructureDispatcher,
//     broker: overriddenContext.broker || context.broker,
//     transactions: overriddenContext.transactions || context.transactions,
//     accountMapper: overriddenContext.accountMapper || context.accountMapper,
//     accountRepository: overriddenContext.accountRepository || context.accountRepository,
//     accountService: overriddenContext.accountService || context.accountService,
//     userRepository: overriddenContext.userRepository || context.userRepository,
//     userService: overriddenContext.userService || context.userService,
//     userRegisterService: overriddenContext.userRegisterService || context.userRegisterService,
//     featureMapper: overriddenContext.featureMapper || context.featureMapper,
//     featureRepository: overriddenContext.featureRepository || context.featureRepository,
//     featureService: overriddenContext.featureService || context.featureService,
//     createFeatureUseCase: overriddenContext.createFeatureUseCase || context.createFeatureUseCase,
//     updateFeatureUseCase: overriddenContext.updateFeatureUseCase || context.updateFeatureUseCase,
//     planMapper: overriddenContext.planMapper || context.planMapper,
//     planRepository: overriddenContext.planRepository || context.planRepository,
//     planService: overriddenContext.planService || context.planService,
//     fetchPlanUseCase: overriddenContext.fetchPlanUseCase || context.fetchPlanUseCase,
//     createPlanUseCase: overriddenContext.createPlanUseCase || context.createPlanUseCase,
//     updatePlanUseCase: overriddenContext.updatePlanUseCase || context.updatePlanUseCase,
//     activatePlanUseCase: overriddenContext.activatePlanUseCase || context.activatePlanUseCase,
//     deactivatePlanUseCase: overriddenContext.deactivatePlanUseCase || context.deactivatePlanUseCase,
//     addPlanFeatureUseCase: overriddenContext.addPlanFeatureUseCase || context.addPlanFeatureUseCase,
//     removePlanFeatureUseCase: overriddenContext.removePlanFeatureUseCase || context.removePlanFeatureUseCase,
//     checkoutSessionMapper: overriddenContext.checkoutSessionMapper || context.checkoutSessionMapper,
//     checkoutSessionRepository: overriddenContext.checkoutSessionRepository || context.checkoutSessionRepository,
//     invoiceMapper: overriddenContext.invoiceMapper || context.invoiceMapper,
//     invoiceRepository: overriddenContext.invoiceRepository || context.invoiceRepository,
//     invoiceService: overriddenContext.invoiceService || context.invoiceService,
//     paymentTransactionMapper: overriddenContext.paymentTransactionMapper || context.paymentTransactionMapper,
//     paymentTransactionRepository: overriddenContext.paymentTransactionRepository || context.paymentTransactionRepository,
//     paymentStatusUpdateMapper: overriddenContext.paymentStatusUpdateMapper || context.paymentStatusUpdateMapper,
//     paymentStatusUpdateRepository: overriddenContext.paymentStatusUpdateRepository || context.paymentStatusUpdateRepository,
//     orderMapper: overriddenContext.orderMapper || context.orderMapper,
//     orderRepository: overriddenContext.orderRepository || context.orderRepository,
//     orderService: overriddenContext.orderService || context.orderService,
//     paymentGateway: overriddenContext.paymentGateway || context.paymentGateway,
//     paymentService: overriddenContext.paymentService || context.paymentService,
//     purchaseSubscriptionUseCase: overriddenContext.purchaseSubscriptionUseCase || context.purchaseSubscriptionUseCase,
//     paymentStatusRepository: overriddenContext.paymentStatusRepository || context.paymentStatusRepository,
//   }
// }
