import {EventEmitter2EventDispatcher} from "./events/event-dispatcher";
import {
  UserService
} from "../modules/users/infrastructure/service/user.service";
import {
  FirestoreUserRepository
} from "../modules/users/infrastructure/repository/impl/firestore.user.repository";

export const dispatcher = new EventEmitter2EventDispatcher();

export const userRepository = new FirestoreUserRepository();

export const userService = new UserService(userRepository);
