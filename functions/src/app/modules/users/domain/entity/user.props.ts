import {UserId} from "./user.entity";
import {UserRole} from "../vo/user-role.vo";
import {UserProfile} from "../vo/user-profile.vo";

export interface UserProps {
  email: string | null;
  roles: UserRole[];
  profile: Readonly<UserProfile>;
}

export interface RegisterUserParams {
  userId: UserId;
  email: string | null;
}
