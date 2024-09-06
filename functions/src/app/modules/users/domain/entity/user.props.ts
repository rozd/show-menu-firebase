import {UserId} from "./user.entity";
import {UserProfile} from "../vo/user-profile.vo";
import {UserRole} from "./user-role.entity";

export interface UserProps {
  email: string | null;
  roles: UserRole[];
  profile: Readonly<UserProfile>;
}

export interface RegisterUserProps {
  userId: UserId;
  email: string | null;
}
