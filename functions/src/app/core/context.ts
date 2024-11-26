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
} from "../modules/purchases/application/mapper/order.mapper";
import {
  FirestoreOrderRepository
} from "../modules/purchases/infrastructure/repository/impl/firestore.order.repository";
import {
  OrderService
} from "../modules/purchases/infrastructure/service/order.service";
import {DomainEventType} from "./events/domain-event-type";
import {
  FirestoreInvoiceRepository
} from "../modules/purchases/infrastructure/repository/impl/firestore.invoice.repository";
import {
  InvoiceMapper
} from "../modules/purchases/application/mapper/invoice.mapper";
import {
  InvoiceService
} from "../modules/purchases/infrastructure/service/invoice.service";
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
  InvoiceModel
} from "../modules/purchases/infrastructure/model/invoice.model";
import {Invoice} from "../modules/purchases/domain/entity/invoice.entity";
import {
  InvoiceRepository
} from "../modules/purchases/infrastructure/repository/invoice.repository";
import {
  OrderModel
} from "../modules/purchases/infrastructure/model/order.model";
import {Order} from "../modules/purchases/domain/entity/order.entity";
import {
  OrderRepository
} from "../modules/purchases/infrastructure/repository/order.repository";
import {
  accountMapper,
  broker,
  dispatcher,
  featureMapper,
  infrastructureDispatcher,
  invoiceMapper,
  orderMapper,
  planMapper,
  subscriptionMapper,
  unitOfWorkFactory
} from "./context.static";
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
  RegisterUserUseCase
} from "../modules/users/domain/usecase/register-user.usecase";
import {
  CheckExpiredSubscriptionsUseCase
} from "../modules/subscriptions/domain/usecase/check-expired-subscriptions.usecase";
import {DomainEventRegistry} from "../../lib/ddd/events/domain-event-registry";
import {FirestoreLiqPayClient} from "firestore-liqpay-node-client";
import {
  CancelPurchaseUseCase
} from "../modules/purchases/domain/usecase/cancel-purchase.usecase";
import {
  PurchaseSubscriptionUseCase
} from "../modules/purchases/domain/usecase/purchase-subscription.usecase";
import {
  PaymentGateway
} from "../modules/purchases/infrastructure/service/payment-gateway";
import {
  LiqPayPaymentGateway
} from "../modules/purchases/infrastructure/service/liqpay/liqpay.payment-gateway";
import {
  AdminService
} from "../modules/users/infrastructure/service/admin.service";
import {
  RegisterAdminUseCase
} from "../modules/users/domain/usecase/register-admin.usecase";
import {
  UpdateOrderWithCheckoutSessionUseCase
} from "../modules/purchases/domain/usecase/update-order-with-checkout-session.usecase";
import {
  UpdateInvoiceWithPaymentStatusUseCase
} from "../modules/purchases/domain/usecase/update-invoice-with-payment-status.usecase";
import {
  SuspendSubscriptionUseCase
} from "../modules/subscriptions/domain/usecase/suspend-subscription.usecase";
import {
  CancelSubscriptionUseCase
} from "../modules/subscriptions/domain/usecase/cancel-subscription.usecase";
import {
  AccountPermissionRepository
} from "../modules/permissions/infrastructure/repository/account-permission.repository";
import {
  AccountPermissionService
} from "../modules/permissions/infrastructure/service/account-permission.service";
import {
  SetInitialAccountPermissionsUseCase
} from "../modules/permissions/domain/usecase/set-initial-account-permissions.usecase";
import {
  FirestoreAccountPermissionRepository
} from "../modules/permissions/infrastructure/repository/impl/firestore.account-permission.repository";
import {
  RegisterAccountUseCase
} from "../modules/users/domain/usecase/register-account.usecase";

export interface Container {
  firestoreLiqPayClient: FirestoreLiqPayClient;

  dispatcher: DomainEventDispatcher<DomainEventType>;
  infrastructureDispatcher: InfrastructureEventDispatcher;
  broker: EventBroker;

  unitOfWorkFactory: () => FirestoreUnitOfWork<DomainEventType>;

  // account

  accountMapper: Mapper<Account, AccountModel>;
  accountRepository: AccountRepository;
  accountServiceFactory: (transaction: any) => AccountService;

  // user

  userMapper: Mapper<User, UserModel>;
  userRoleMapper: Mapper<UserRole, UserRoleModel>;
  userRepository: UserRepository;
  userRoleRepository: UserRoleRepository;
  userServiceFactory: (transaction: any) => UserService;
  userRegisterServiceFactory: (transaction: any) => RegisterUserService;
  adminServiceFactory: (transaction: any) => AdminService;

  registerUserUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => RegisterUserUseCase;
  registerAdminUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => RegisterAdminUseCase;
  registerAccountUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => RegisterAccountUseCase;

  // products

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

  // purchases

  invoiceMapper: Mapper<Invoice, InvoiceModel>;
  invoiceRepository: InvoiceRepository;
  invoiceServiceFactory: (transaction: any) => InvoiceService;

  orderMapper: Mapper<Order, OrderModel>;
  orderRepository: OrderRepository;
  orderServiceFactory: (transaction: any) => OrderService;

  paymentGateway: PaymentGateway;
  purchaseSubscriptionUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => PurchaseSubscriptionUseCase;
  cancelPurchaseUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => CancelPurchaseUseCase;
  updateOrderWithCheckoutSessionUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => UpdateOrderWithCheckoutSessionUseCase;
  updateInvoiceWithPaymentStatusUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => UpdateInvoiceWithPaymentStatusUseCase;

  // subscriptions

  subscriptionMapper: Mapper<Subscription, SubscriptionModel>;
  subscriptionRepository: SubscriptionRepository;
  subscriptionServiceFactory: (transaction: any) => SubscriptionService;

  activateSubscriptionUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => ActivateSubscriptionUseCase;
  suspendSubscriptionUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => SuspendSubscriptionUseCase;
  cancelSubscriptionUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => CancelSubscriptionUseCase;
  checkExpiredSubscriptionsUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => CheckExpiredSubscriptionsUseCase;

  // permissions

  accountPermissionRepository: AccountPermissionRepository;
  accountPermissionServiceFactory: (transaction: any) => AccountPermissionService;

  setInitialAccountPermissionsUseCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => SetInitialAccountPermissionsUseCase;
}

let statical: Partial<Container> = {
  unitOfWorkFactory: unitOfWorkFactory,
  dispatcher: dispatcher,
  infrastructureDispatcher: infrastructureDispatcher,
  broker: broker,
  accountMapper: accountMapper,
  featureMapper: featureMapper,
  planMapper: planMapper,
  invoiceMapper: invoiceMapper,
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

  // LiqPay

  const firestoreLiqPayClient = overridden.firestoreLiqPayClient || statical.firestoreLiqPayClient || new FirestoreLiqPayClient({payments: {invoicesCollection: "invoices", sessionsCollection: "accounts/{accountId}/checkout-sessions"}});

  // Core

  const dispatcher = overridden.dispatcher || statical.dispatcher || new EventEmitter2EventDispatcher();
  const infrastructureDispatcher = overridden.infrastructureDispatcher || statical.infrastructureDispatcher || new InfrastructureEventDispatcher();
  const broker = overridden.broker || statical.broker || new EventBroker(infrastructureDispatcher);

  const unitOfWorkFactory = overridden.unitOfWorkFactory || statical.unitOfWorkFactory || (() => new FirestoreTransactionUnitOfWork(dispatcher));

  const accountMapper = overridden.accountMapper || statical.accountMapper || new AccountMapper();
  const accountRepository = overridden.accountRepository || statical.accountRepository || new FirestoreAccountRepository(accountMapper);
  const accountServiceFactory = overridden.accountServiceFactory || statical.accountServiceFactory || ((transaction: any) => new AccountService(accountRepository, transaction));

  // User

  const userMapper = overridden.userMapper || statical.userMapper || new UserMapper();
  const userRoleMapper = overridden.userRoleMapper || statical.userRoleMapper || new UserRoleMapper();
  const userRepository = overridden.userRepository || statical.userRepository || new FirestoreUserRepository(userMapper);
  const userRoleRepository = overridden.userRoleRepository || statical.userRoleRepository || new FirestoreUserRoleRepository(userRoleMapper);
  const userServiceFactory = overridden.userServiceFactory || statical.userServiceFactory || ((transaction: any) => new UserService(userRepository, transaction));
  const userRegisterServiceFactory = overridden.userRegisterServiceFactory || statical.userRegisterServiceFactory || ((transaction: any) => new RegisterUserService(userRepository, transaction));
  const adminServiceFactory = overridden.adminServiceFactory || statical.adminServiceFactory || ((_: any) => new AdminService());
  const registerUserUseCaseFactory = overridden.registerUserUseCaseFactory || statical.registerUserUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new RegisterUserUseCase(userRegisterServiceFactory(transaction), registry));
  const registerAdminUseCaseFactory = overridden.registerAdminUseCaseFactory || statical.registerAdminUseCaseFactory || ((transaction: any, _: DomainEventRegistry<any>) => new RegisterAdminUseCase(adminServiceFactory(transaction)));
  const registerAccountUseCaseFactory = overridden.registerAccountUseCaseFactory || statical.registerAccountUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new RegisterAccountUseCase(accountServiceFactory(transaction), userServiceFactory(transaction), registry));

  // Products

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

  // Purchases

  const invoiceMapper = overridden.invoiceMapper || statical.invoiceMapper || new InvoiceMapper();
  const invoiceRepository = overridden.invoiceRepository || statical.invoiceRepository || new FirestoreInvoiceRepository(invoiceMapper);
  const invoiceServiceFactory = overridden.invoiceServiceFactory || statical.invoiceServiceFactory || ((transaction: any) => new InvoiceService(invoiceRepository, transaction));

  const orderMapper = overridden.orderMapper || statical.orderMapper || new OrderMapper();
  const orderRepository = overridden.orderRepository || statical.orderRepository || new FirestoreOrderRepository(orderMapper);
  const orderServiceFactory = overridden.orderServiceFactory || statical.orderServiceFactory || ((transaction: any) => new OrderService(orderRepository, transaction));

  const paymentGateway = overridden.paymentGateway || statical.paymentGateway || new LiqPayPaymentGateway(firestoreLiqPayClient, invoiceMapper);

  const purchaseSubscriptionUseCaseFactory = overridden.purchaseSubscriptionUseCaseFactory || statical.purchaseSubscriptionUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new PurchaseSubscriptionUseCase(accountServiceFactory(transaction), planServiceFactory(transaction), orderServiceFactory(transaction), userServiceFactory(transaction), invoiceServiceFactory(transaction), paymentGateway, registry));
  const cancelPurchaseUseCaseFactory = overridden.cancelPurchaseUseCaseFactory || statical.cancelPurchaseUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new CancelPurchaseUseCase(orderServiceFactory(transaction), invoiceServiceFactory(transaction), paymentGateway, registry));
  const updateOrderWithCheckoutSessionUseCaseFactory = overridden.updateOrderWithCheckoutSessionUseCaseFactory || statical.updateOrderWithCheckoutSessionUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new UpdateOrderWithCheckoutSessionUseCase(orderServiceFactory(transaction), invoiceServiceFactory(transaction), registry));
  const updateInvoiceWithPaymentStatusUseCaseFactory = overridden.updateInvoiceWithPaymentStatusUseCaseFactory || statical.updateInvoiceWithPaymentStatusUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new UpdateInvoiceWithPaymentStatusUseCase(invoiceServiceFactory(transaction), registry));

  // Subscription

  const subscriptionMapper = overridden.subscriptionMapper || statical.subscriptionMapper || new SubscriptionMapper();
  const subscriptionRepository = overridden.subscriptionRepository || statical.subscriptionRepository || new FirestoreSubscriptionRepository(subscriptionMapper);
  const subscriptionServiceFactory = overridden.subscriptionServiceFactory || statical.subscriptionServiceFactory || ((transaction: any) => new SubscriptionService(subscriptionRepository, transaction));

  const activateSubscriptionUseCaseFactory = overridden.activateSubscriptionUseCaseFactory || statical.activateSubscriptionUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new ActivateSubscriptionUseCase(invoiceServiceFactory(transaction), orderServiceFactory(transaction), subscriptionServiceFactory(transaction), planServiceFactory(transaction), registry));
  const suspendSubscriptionUseCaseFactory = overridden.suspendSubscriptionUseCaseFactory || statical.suspendSubscriptionUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new SuspendSubscriptionUseCase(invoiceServiceFactory(transaction), subscriptionServiceFactory(transaction), registry));
  const cancelSubscriptionUseCaseFactory = overridden.cancelSubscriptionUseCaseFactory || statical.cancelSubscriptionUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new CancelSubscriptionUseCase(invoiceServiceFactory(transaction), subscriptionServiceFactory(transaction), registry));
  const checkExpiredSubscriptionsUseCaseFactory = overridden.checkExpiredSubscriptionsUseCaseFactory || statical.checkExpiredSubscriptionsUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new CheckExpiredSubscriptionsUseCase(accountServiceFactory(transaction), subscriptionServiceFactory(transaction), registry));

  // Permission

  const accountPermissionRepository = overridden.accountPermissionRepository || statical.accountPermissionRepository || new FirestoreAccountPermissionRepository();
  const accountPermissionServiceFactory = overridden.accountPermissionServiceFactory || statical.accountPermissionServiceFactory || ((transaction: any) => new AccountPermissionService(accountPermissionRepository, transaction));
  const setInitialAccountPermissionsUseCaseFactory = overridden.setInitialAccountPermissionsUseCaseFactory || statical.setInitialAccountPermissionsUseCaseFactory || ((transaction: any, registry: DomainEventRegistry<any>) => new SetInitialAccountPermissionsUseCase(accountServiceFactory(transaction), accountPermissionServiceFactory(transaction), registry));

  return {
    firestoreLiqPayClient,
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
    adminServiceFactory: adminServiceFactory,
    registerUserUseCaseFactory: registerUserUseCaseFactory,
    registerAdminUseCaseFactory: registerAdminUseCaseFactory,
    registerAccountUseCaseFactory: registerAccountUseCaseFactory,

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

    invoiceMapper,
    invoiceRepository,
    invoiceServiceFactory: invoiceServiceFactory,
    orderMapper,
    orderRepository,
    orderServiceFactory: orderServiceFactory,
    paymentGateway,
    purchaseSubscriptionUseCaseFactory: purchaseSubscriptionUseCaseFactory,
    cancelPurchaseUseCaseFactory: cancelPurchaseUseCaseFactory,
    updateOrderWithCheckoutSessionUseCaseFactory: updateOrderWithCheckoutSessionUseCaseFactory,
    updateInvoiceWithPaymentStatusUseCaseFactory: updateInvoiceWithPaymentStatusUseCaseFactory,

    subscriptionMapper,
    subscriptionRepository,
    subscriptionServiceFactory: subscriptionServiceFactory,
    activateSubscriptionUseCaseFactory: activateSubscriptionUseCaseFactory,
    suspendSubscriptionUseCaseFactory: suspendSubscriptionUseCaseFactory,
    cancelSubscriptionUseCaseFactory: cancelSubscriptionUseCaseFactory,
    checkExpiredSubscriptionsUseCaseFactory: checkExpiredSubscriptionsUseCaseFactory,

    accountPermissionRepository,
    accountPermissionServiceFactory: accountPermissionServiceFactory,
    setInitialAccountPermissionsUseCaseFactory: setInitialAccountPermissionsUseCaseFactory
  };
}
