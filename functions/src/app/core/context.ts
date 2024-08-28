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
  InfrastructureEventDispatcher,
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
  accountMapper,
  broker,
  checkoutSessionMapper,
  dispatcher,
  featureMapper,
  infrastructureDispatcher,
  invoiceMapper,
  orderMapper,
  paymentStatusUpdateMapper,
  paymentTransactionMapper,
  planMapper, subscriptionMapper,
  transactions
} from "./context.static";
import {
  CancelPurchaseUseCase
} from "../modules/subscriptions/domain/usecase/cancel-purchase.usecase";
import {
  ActivateSubscriptionUseCase
} from "../modules/subscriptions/domain/usecase/activate-subscription.usecase";
import {
  SubscriptionModel
} from "../modules/subscriptions/infrastructure/model/subscription.model";
import {
  Subscription
} from "../modules/subscriptions/domain/entity/subscription.entity";
import {
  SubscriptionRepository
} from "../modules/subscriptions/infrastructure/repository/subscription.repository";
import {
  SubscriptionService
} from "../modules/subscriptions/infrastructure/service/subscription.service";
import {
  SubscriptionMapper
} from "../modules/subscriptions/application/mapper/subscription.mapper";
import {
  FirestoreSubscriptionRepository
} from "../modules/subscriptions/infrastructure/repository/impl/firestore.subscription.repository";

export interface Container {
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
  paymentStatusUpdateUseCase: PaymentStatusUpdateUseCase;
  cancelPurchaseUseCase: CancelPurchaseUseCase;

  subscriptionMapper: Mapper<Subscription, SubscriptionModel>;
  subscriptionRepository: SubscriptionRepository;
  subscriptionService: SubscriptionService;

  activateSubscriptionUseCase: ActivateSubscriptionUseCase;
}

let statical: Partial<Container> = {
  dispatcher: dispatcher,
  infrastructureDispatcher: infrastructureDispatcher,
  broker: broker,
  transactions: transactions,
  accountMapper: accountMapper,
  featureMapper: featureMapper,
  planMapper: planMapper,
  checkoutSessionMapper: checkoutSessionMapper,
  invoiceMapper: invoiceMapper,
  paymentTransactionMapper: paymentTransactionMapper,
  paymentStatusUpdateMapper: paymentStatusUpdateMapper,
  orderMapper: orderMapper,
  subscriptionMapper: subscriptionMapper,
};
export function setStatic(statics: Partial<Container>) {
  statical = statics;
}

let overridden: Partial<Container> = {};
export function override(overrides: Partial<Container>) {
  overridden = overrides;
}
export function reset() {
  overridden = {};
}

export default function (): Container {
  const dispatcher = overridden.dispatcher || statical.dispatcher || new EventEmitter2EventDispatcher();
  const infrastructureDispatcher = overridden.infrastructureDispatcher || statical.infrastructureDispatcher || new InfrastructureEventDispatcher();
  const broker = overridden.broker || statical.broker || new EventBroker(infrastructureDispatcher);
  const transactions = overridden.transactions || statical.transactions || new FirestoreTransactionManager();

  const accountMapper = overridden.accountMapper || statical.accountMapper || new AccountMapper();
  const accountRepository = overridden.accountRepository || statical.accountRepository || new FirestoreAccountRepository(accountMapper);
  const accountService = overridden.accountService || statical.accountService || new AccountService(accountRepository);

  const userRepository = overridden.userRepository || statical.userRepository || new FirestoreUserRepository();
  const userService = overridden.userService || statical.userService || new UserService(userRepository, transactions);
  const userRegisterService = overridden.userRegisterService || statical.userRegisterService || new RegisterUserService(userRepository, accountRepository, transactions);

  const featureMapper = overridden.featureMapper || statical.featureMapper || new FeatureMapper();
  const featureRepository = overridden.featureRepository || statical.featureRepository || new FirestoreFeatureRepository(featureMapper);
  const featureService = overridden.featureService || statical.featureService || new FeatureService(featureRepository);
  const createFeatureUseCase = overridden.createFeatureUseCase || statical.createFeatureUseCase || new CreateFeatureUseCase(featureService, dispatcher as DomainEventDispatcher<FeatureEventType>);
  const updateFeatureUseCase = overridden.updateFeatureUseCase || statical.updateFeatureUseCase || new UpdateFeatureUseCase(featureService, dispatcher as DomainEventDispatcher<FeatureEventType>);

  const planMapper = overridden.planMapper || statical.planMapper || new PlanMapper();
  const planRepository = overridden.planRepository || statical.planRepository || new FirestorePlanRepository(planMapper);
  const planService = overridden.planService || statical.planService || new PlanService(planRepository);
  const fetchPlanUseCase = overridden.fetchPlanUseCase || statical.fetchPlanUseCase || new FetchPlanUseCase(planService, dispatcher as DomainEventDispatcher<PlanEventType>);
  const createPlanUseCase = overridden.createPlanUseCase || statical.createPlanUseCase || new CreatePlanUseCase(planService, dispatcher as DomainEventDispatcher<PlanEventType>);
  const updatePlanUseCase = overridden.updatePlanUseCase || statical.updatePlanUseCase || new UpdatePlanUseCase(planService, dispatcher as DomainEventDispatcher<PlanEventType>);
  const activatePlanUseCase = overridden.activatePlanUseCase || statical.activatePlanUseCase || new ActivatePlanUseCase(planService, dispatcher as DomainEventDispatcher<PlanEventType>);
  const deactivatePlanUseCase = overridden.deactivatePlanUseCase || statical.deactivatePlanUseCase || new DeactivatePlanUseCase(planService, dispatcher as DomainEventDispatcher<PlanEventType>);
  const addPlanFeatureUseCase = overridden.addPlanFeatureUseCase || statical.addPlanFeatureUseCase || new AddPlanFeatureUseCase(planService, dispatcher as DomainEventDispatcher<PlanEventType>);
  const removePlanFeatureUseCase = overridden.removePlanFeatureUseCase || statical.removePlanFeatureUseCase || new RemovePlanFeatureUseCase(planService, dispatcher as DomainEventDispatcher<PlanEventType>);

  const checkoutSessionMapper = overridden.checkoutSessionMapper || statical.checkoutSessionMapper || new CheckoutSessionMapper();

  const checkoutSessionRepository = overridden.checkoutSessionRepository || statical.checkoutSessionRepository || new FirestoreCheckoutSessionRepository(checkoutSessionMapper);

  const invoiceMapper = overridden.invoiceMapper || statical.invoiceMapper || new InvoiceMapper();
  const invoiceRepository = overridden.invoiceRepository || statical.invoiceRepository || new FirestoreInvoiceRepository(invoiceMapper);
  const invoiceService = overridden.invoiceService || statical.invoiceService || new InvoiceService(invoiceRepository);

  const paymentTransactionMapper = overridden.paymentTransactionMapper || statical.paymentTransactionMapper || new PaymentTransactionMapper();
  const paymentTransactionRepository = overridden.paymentTransactionRepository || statical.paymentTransactionRepository || new FirestorePaymentTransactionRepository(paymentTransactionMapper);

  const paymentStatusUpdateMapper = overridden.paymentStatusUpdateMapper || statical.paymentStatusUpdateMapper || new PaymentStatusUpdateMapper();
  const paymentStatusUpdateRepository = overridden.paymentStatusUpdateRepository || statical.paymentStatusUpdateRepository || new FirestorePaymentStatusUpdateRepository(paymentStatusUpdateMapper);

  // Order

  const orderMapper = overridden.orderMapper || statical.orderMapper || new OrderMapper();
  const orderRepository = overridden.orderRepository || statical.orderRepository || new FirestoreOrderRepository(orderMapper);
  const orderService = overridden.orderService || statical.orderService || new OrderService(orderRepository, checkoutSessionRepository, paymentTransactionRepository, paymentStatusUpdateRepository, transactions);

  // Payment Gateway

  const paymentGateway = overridden.paymentGateway || statical.paymentGateway || new LiqPayPaymentGateway();
  const paymentService = overridden.paymentService || statical.paymentService || new PaymentService(paymentGateway);

  const purchaseSubscriptionUseCase = overridden.purchaseSubscriptionUseCase || statical.purchaseSubscriptionUseCase || new PurchaseSubscriptionUseCase(accountService, planService, orderService, invoiceService, paymentService, dispatcher as DomainEventDispatcher<DomainEventType>);
  const paymentStatusUpdateUseCase = overridden.paymentStatusUpdateUseCase || statical.paymentStatusUpdateUseCase || new PaymentStatusUpdateUseCase(invoiceService, orderService, orderService, orderService, paymentService, dispatcher as DomainEventDispatcher<DomainEventType>);
  const cancelPurchaseUseCase = overridden.cancelPurchaseUseCase || statical.cancelPurchaseUseCase || new CancelPurchaseUseCase(orderService, invoiceService, dispatcher as DomainEventDispatcher<DomainEventType>);

  // Subscription

  const subscriptionMapper = overridden.subscriptionMapper || statical.subscriptionMapper || new SubscriptionMapper();
  const subscriptionRepository = overridden.subscriptionRepository || statical.subscriptionRepository || new FirestoreSubscriptionRepository(subscriptionMapper);
  const subscriptionService = overridden.subscriptionService || statical.subscriptionService || new SubscriptionService(subscriptionRepository);

  const activateSubscriptionUseCase = overridden.activateSubscriptionUseCase || statical.activateSubscriptionUseCase || new ActivateSubscriptionUseCase(orderService, subscriptionService, planService, dispatcher as DomainEventDispatcher<DomainEventType>);

  return {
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
    paymentStatusUpdateUseCase,
    cancelPurchaseUseCase,
    subscriptionMapper,
    subscriptionRepository,
    subscriptionService,
    activateSubscriptionUseCase,
  };
}
