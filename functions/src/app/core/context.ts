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

export const dispatcher = new EventEmitter2EventDispatcher();

export const infrastructureDispatcher = new InfrastructureEventDispatcher();
export const broker = new EventBroker(infrastructureDispatcher);

export const accountRepository = new FirestoreAccountRepository();
export const accountService = new AccountService(accountRepository);

export const userRepository = new FirestoreUserRepository();
export const userService = new UserService(userRepository);
