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
