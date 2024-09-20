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
  planMapper,
  subscriptionMapper,
  unitOfWorkFactory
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
import {
  FirestoreUnitOfWork
} from "../../lib/unit-of-work/firestore.unit-of-work";
import {
  FirestoreTransactionUnitOfWork
} from "../../lib/unit-of-work/firestore.transaction.unit-of-work";
import {UserMapper} from "../modules/users/appllication/mapper/user.mapper";
import {UserModel} from "../modules/users/infrastructure/model/user.model";
import {User} from "../modules/users/domain/entity/user.entity";
import {
  UserRoleModel
} from "../modules/users/infrastructure/model/user-role.model";
import {UserRole} from "../modules/users/domain/entity/user-role.entity";
import {
  FirestoreUserRoleRepository
} from "../modules/users/infrastructure/repository/impl/firestore.user-role.repository";
import {
  UserRoleMapper
} from "../modules/users/appllication/mapper/user-role.mapper";
import {
  UserRoleRepository
} from "../modules/users/infrastructure/repository/user-role.repository";
import {
  CheckoutSessionService
} from "../modules/subscriptions/infrastructure/service/checkout-session.service";
import {
  PaymentTransactionService
} from "../modules/subscriptions/infrastructure/service/payment-transaction.service";
import {
  PaymentStatusUpdateService
} from "../modules/subscriptions/infrastructure/service/payment-status-update.service";
import {
  RegisterUserUseCase
} from "../modules/users/domain/usecase/register-user.usecase";
import {
  CheckExpiredSubscriptionsUseCase
} from "../modules/subscriptions/domain/usecase/check-expired-subscriptions.usecase";
import {DomainEventRegistry} from "../../lib/ddd/events/domain-event-registry";

export interface Container {
  dispatcher: DomainEventDispatcher<DomainEventType>;
  infrastructureDispatcher: InfrastructureEventDispatcher;
  broker: EventBroker;

  unitOfWorkFactory: () => FirestoreUnitOfWork<DomainEventType>;

  accountMapper: Mapper<Account, AccountModel>;
  accountRepository: AccountRepository;
  accountServiceFactory: (transaction: any) => AccountService;

  userMapper: Mapper<User, UserModel>;
  userRoleMapper: Mapper<UserRole, UserRoleModel>;
  userRepository: UserRepository;
  userRoleRepository: UserRoleRepository;
  userServiceFactory: (transaction: any) => UserService;
  userRegisterServiceFactory: (transaction: any) => RegisterUserService;

  featureMapper: Mapper<Feature, FeatureModel>;
  featureRepository: FeatureRepository;
  featureServiceFactory: (transaction: any) => FeatureService;
  createFeatureUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => CreateFeatureUseCase;
  updateFeatureUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => UpdateFeatureUseCase;

  planMapper: Mapper<Plan, PlanModel>;
  planRepository: PlanRepository;
  planServiceFactory: (transaction: any) => PlanService;
  fetchPlanUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => FetchPlanUseCase;
  createPlanUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => CreatePlanUseCase;
  updatePlanUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => UpdatePlanUseCase;
  activatePlanUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => ActivatePlanUseCase;
  deactivatePlanUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => DeactivatePlanUseCase;
  addPlanFeatureUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => AddPlanFeatureUseCase;
  removePlanFeatureUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => RemovePlanFeatureUseCase;

  checkoutSessionMapper: Mapper<CheckoutSession, CheckoutSessionModel>;
  checkoutSessionRepository: CheckoutSessionRepository;

  invoiceMapper: Mapper<Invoice, InvoiceModel>;
  invoiceRepository: InvoiceRepository;
  invoiceServiceFactory: (transaction: any) => InvoiceService;

  paymentTransactionMapper: Mapper<PaymentTransaction, PaymentTransactionModel>;
  paymentTransactionRepository: PaymentTransactionRepository;

  paymentStatusUpdateMapper: Mapper<PaymentStatusUpdate, PaymentStatusUpdateModel>;
  paymentStatusUpdateRepository: PaymentStatusUpdateRepository;

  orderMapper: Mapper<Order, OrderModel>;
  orderRepository: OrderRepository;
  orderServiceFactory: (transaction: any) => OrderService;
  checkoutSessionServiceFactory: (transaction: any) => CheckoutSessionService;
  paymentTransactionServiceFactory: (transaction: any) => PaymentTransactionService;
  paymentStatusUpdateServiceFactory: (transaction: any) => PaymentStatusUpdateService;

  paymentGateway: PaymentGateway;
  paymentService: PaymentService;
  purchaseSubscriptionUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => PurchaseSubscriptionUseCase;
  paymentStatusUpdateUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => PaymentStatusUpdateUseCase;
  cancelPurchaseUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => CancelPurchaseUseCase;

  subscriptionMapper: Mapper<Subscription, SubscriptionModel>;
  subscriptionRepository: SubscriptionRepository;
  subscriptionServiceFactory: (transaction: any) => SubscriptionService;

  activateSubscriptionUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => ActivateSubscriptionUseCase;

  registerUserUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => RegisterUserUseCase;
  checkExpiredSubscriptionsUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => CheckExpiredSubscriptionsUseCase;
}

let statical: Partial<Container> = {
  unitOfWorkFactory: unitOfWorkFactory,
  dispatcher: dispatcher,
  infrastructureDispatcher: infrastructureDispatcher,
  broker: broker,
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

  const unitOfWorkFactory = overridden.unitOfWorkFactory || statical.unitOfWorkFactory || (() => new FirestoreTransactionUnitOfWork(dispatcher));

  const accountMapper = overridden.accountMapper || statical.accountMapper || new AccountMapper();
  const accountRepository = overridden.accountRepository || statical.accountRepository || new FirestoreAccountRepository(accountMapper);
  const accountServiceFactory = overridden.accountServiceFactory || statical.accountServiceFactory || ((transaction: any) => new AccountService(accountRepository, transaction));

  const userMapper = overridden.userMapper || statical.userMapper || new UserMapper();
  const userRoleMapper = overridden.userRoleMapper || statical.userRoleMapper || new UserRoleMapper();
  const userRepository = overridden.userRepository || statical.userRepository || new FirestoreUserRepository(userMapper);
  const userRoleRepository = overridden.userRoleRepository || statical.userRoleRepository || new FirestoreUserRoleRepository(userRoleMapper);
  const userServiceFactory = overridden.userServiceFactory || statical.userServiceFactory || ((transaction: any) => new UserService(userRepository, userRoleRepository, transaction));
  const userRegisterServiceFactory = overridden.userRegisterServiceFactory || statical.userRegisterServiceFactory || ((transaction: any) => new RegisterUserService(userRepository, userRoleRepository, transaction));

  const featureMapper = overridden.featureMapper || statical.featureMapper || new FeatureMapper();
  const featureRepository = overridden.featureRepository || statical.featureRepository || new FirestoreFeatureRepository(featureMapper);
  const featureServiceFactory = overridden.featureServiceFactory || statical.featureServiceFactory || ((transaction: any) => new FeatureService(featureRepository, transaction));
  const createFeatureUseCaseFactory = overridden.createFeatureUseCaseFactory || statical.createFeatureUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new CreateFeatureUseCase(featureServiceFactory(transaction), registry));
  const updateFeatureUseCaseFactory = overridden.updateFeatureUseCaseFactory || statical.updateFeatureUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new UpdateFeatureUseCase(featureServiceFactory(transaction), registry));

  const planMapper = overridden.planMapper || statical.planMapper || new PlanMapper();
  const planRepository = overridden.planRepository || statical.planRepository || new FirestorePlanRepository(planMapper);
  const planServiceFactory = overridden.planServiceFactory || statical.planServiceFactory || ((transaction: any) => new PlanService(planRepository, transaction));
  const fetchPlanUseCaseFactory = overridden.fetchPlanUseCaseFactory || statical.fetchPlanUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new FetchPlanUseCase(planServiceFactory(transaction), registry));
  const createPlanUseCaseFactory = overridden.createPlanUseCaseFactory || statical.createPlanUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new CreatePlanUseCase(planServiceFactory(transaction), registry));
  const updatePlanUseCaseFactory = overridden.updatePlanUseCaseFactory || statical.updatePlanUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new UpdatePlanUseCase(planServiceFactory(transaction), registry));
  const activatePlanUseCaseFactory = overridden.activatePlanUseCaseFactory || statical.activatePlanUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new ActivatePlanUseCase(planServiceFactory(transaction), registry));
  const deactivatePlanUseCaseFactory = overridden.deactivatePlanUseCaseFactory || statical.deactivatePlanUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new DeactivatePlanUseCase(planServiceFactory(transaction), registry));
  const addPlanFeatureUseCaseFactory = overridden.addPlanFeatureUseCaseFactory || statical.addPlanFeatureUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new AddPlanFeatureUseCase(planServiceFactory(transaction), registry));
  const removePlanFeatureUseCaseFactory = overridden.removePlanFeatureUseCaseFactory || statical.removePlanFeatureUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new RemovePlanFeatureUseCase(planServiceFactory(transaction), registry));

  const checkoutSessionMapper = overridden.checkoutSessionMapper || statical.checkoutSessionMapper || new CheckoutSessionMapper();

  const checkoutSessionRepository = overridden.checkoutSessionRepository || statical.checkoutSessionRepository || new FirestoreCheckoutSessionRepository(checkoutSessionMapper);

  const invoiceMapper = overridden.invoiceMapper || statical.invoiceMapper || new InvoiceMapper();
  const invoiceRepository = overridden.invoiceRepository || statical.invoiceRepository || new FirestoreInvoiceRepository(invoiceMapper);
  const invoiceServiceFactory = overridden.invoiceServiceFactory || statical.invoiceServiceFactory || ((transaction: any) => new InvoiceService(invoiceRepository, transaction));

  const paymentTransactionMapper = overridden.paymentTransactionMapper || statical.paymentTransactionMapper || new PaymentTransactionMapper();
  const paymentTransactionRepository = overridden.paymentTransactionRepository || statical.paymentTransactionRepository || new FirestorePaymentTransactionRepository(paymentTransactionMapper);

  const paymentStatusUpdateMapper = overridden.paymentStatusUpdateMapper || statical.paymentStatusUpdateMapper || new PaymentStatusUpdateMapper();
  const paymentStatusUpdateRepository = overridden.paymentStatusUpdateRepository || statical.paymentStatusUpdateRepository || new FirestorePaymentStatusUpdateRepository(paymentStatusUpdateMapper);

  // Order

  const orderMapper = overridden.orderMapper || statical.orderMapper || new OrderMapper();
  const orderRepository = overridden.orderRepository || statical.orderRepository || new FirestoreOrderRepository(orderMapper);
  const orderServiceFactory = overridden.orderServiceFactory || statical.orderServiceFactory || ((transaction: any) => new OrderService(orderRepository, transaction));

  const checkoutSessionServiceFactory = overridden.checkoutSessionServiceFactory || statical.checkoutSessionServiceFactory || ((transaction: any) => new CheckoutSessionService(checkoutSessionRepository, transaction));
  const paymentTransactionServiceFactory = overridden.paymentTransactionServiceFactory || statical.paymentTransactionServiceFactory || ((transaction: any) => new PaymentTransactionService(paymentTransactionRepository, transaction));
  const paymentStatusUpdateServiceFactory = overridden.paymentStatusUpdateServiceFactory || statical.paymentStatusUpdateServiceFactory || ((transaction: any) => new PaymentStatusUpdateService(paymentStatusUpdateRepository, transaction));

  // Payment Gateway

  const paymentGateway = overridden.paymentGateway || statical.paymentGateway || new LiqPayPaymentGateway();
  const paymentService = overridden.paymentService || statical.paymentService || new PaymentService(paymentGateway);

  const purchaseSubscriptionUseCaseFactory = overridden.purchaseSubscriptionUseCaseFactory || statical.purchaseSubscriptionUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new PurchaseSubscriptionUseCase(accountServiceFactory(transaction), planServiceFactory(transaction), orderServiceFactory(transaction), checkoutSessionServiceFactory(transaction), invoiceServiceFactory(transaction), paymentService, registry));
  const paymentStatusUpdateUseCaseFactory = overridden.paymentStatusUpdateUseCaseFactory || statical.paymentStatusUpdateUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new PaymentStatusUpdateUseCase(invoiceServiceFactory(transaction), orderServiceFactory(transaction), checkoutSessionServiceFactory(transaction), paymentTransactionServiceFactory(transaction), paymentStatusUpdateServiceFactory(transaction), paymentService, registry));
  const cancelPurchaseUseCaseFactory = overridden.cancelPurchaseUseCaseFactory || statical.cancelPurchaseUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new CancelPurchaseUseCase(orderServiceFactory(transaction), checkoutSessionServiceFactory(transaction), invoiceServiceFactory(transaction), registry));

  // Subscription

  const subscriptionMapper = overridden.subscriptionMapper || statical.subscriptionMapper || new SubscriptionMapper();
  const subscriptionRepository = overridden.subscriptionRepository || statical.subscriptionRepository || new FirestoreSubscriptionRepository(subscriptionMapper);
  const subscriptionServiceFactory = overridden.subscriptionServiceFactory || statical.subscriptionServiceFactory || ((transaction: any) => new SubscriptionService(subscriptionRepository, transaction));

  const activateSubscriptionUseCaseFactory = overridden.activateSubscriptionUseCaseFactory || statical.activateSubscriptionUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new ActivateSubscriptionUseCase(orderServiceFactory(transaction), subscriptionServiceFactory(transaction), planServiceFactory(transaction), registry));

  const registerUserUseCaseFactory = overridden.registerUserUseCaseFactory || statical.registerUserUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new RegisterUserUseCase(userRegisterServiceFactory(transaction), accountServiceFactory(transaction), registry));
  const checkExpiredSubscriptionsUseCaseFactory = overridden.checkExpiredSubscriptionsUseCaseFactory || statical.checkExpiredSubscriptionsUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new CheckExpiredSubscriptionsUseCase(accountServiceFactory(transaction), subscriptionServiceFactory(transaction), registry));

  return {
    unitOfWorkFactory,
    dispatcher,
    infrastructureDispatcher,
    broker,
    accountMapper,
    accountRepository,
    accountServiceFactory: accountServiceFactory,
    userMapper,
    userRoleMapper,
    userRepository,
    userRoleRepository,
    userServiceFactory: userServiceFactory,
    userRegisterServiceFactory: userRegisterServiceFactory,
    featureMapper,
    featureRepository,
    featureServiceFactory: featureServiceFactory,
    createFeatureUseCaseFactory: createFeatureUseCaseFactory,
    updateFeatureUseCaseFactory: updateFeatureUseCaseFactory,
    planMapper,
    planRepository,
    planServiceFactory: planServiceFactory,
    fetchPlanUseCaseFactory: fetchPlanUseCaseFactory,
    createPlanUseCaseFactory: createPlanUseCaseFactory,
    updatePlanUseCaseFactory: updatePlanUseCaseFactory,
    activatePlanUseCaseFactory: activatePlanUseCaseFactory,
    deactivatePlanUseCaseFactory: deactivatePlanUseCaseFactory,
    addPlanFeatureUseCaseFactory: addPlanFeatureUseCaseFactory,
    removePlanFeatureUseCaseFactory: removePlanFeatureUseCaseFactory,
    checkoutSessionMapper,
    checkoutSessionRepository,
    invoiceMapper,
    invoiceRepository,
    invoiceServiceFactory: invoiceServiceFactory,
    paymentTransactionMapper,
    paymentTransactionRepository,
    paymentStatusUpdateMapper,
    paymentStatusUpdateRepository,
    orderMapper,
    orderRepository,
    orderServiceFactory: orderServiceFactory,
    paymentGateway,
    paymentService: paymentService,
    checkoutSessionServiceFactory,
    paymentTransactionServiceFactory,
    paymentStatusUpdateServiceFactory,
    purchaseSubscriptionUseCaseFactory: purchaseSubscriptionUseCaseFactory,
    paymentStatusUpdateUseCaseFactory: paymentStatusUpdateUseCaseFactory,
    cancelPurchaseUseCaseFactory: cancelPurchaseUseCaseFactory,
    subscriptionMapper,
    subscriptionRepository,
    subscriptionServiceFactory: subscriptionServiceFactory,
    activateSubscriptionUseCaseFactory: activateSubscriptionUseCaseFactory,
    registerUserUseCaseFactory: registerUserUseCaseFactory,
    checkExpiredSubscriptionsUseCaseFactory: checkExpiredSubscriptionsUseCaseFactory,
  };
}
