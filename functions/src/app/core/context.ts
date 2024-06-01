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

export const dispatcher = new EventEmitter2EventDispatcher();

export const infrastructureDispatcher = new InfrastructureEventDispatcher();
export const broker = new EventBroker(infrastructureDispatcher);

export const transactions = new FirestoreTransactionManager();

export const accountRepository = new FirestoreAccountRepository();
export const accountService = new AccountService(accountRepository);

export const userRepository = new FirestoreUserRepository();
export const userService = new UserService(userRepository, transactions);
export const userRegisterService = new RegisterUserService(userRepository, accountRepository, transactions);
