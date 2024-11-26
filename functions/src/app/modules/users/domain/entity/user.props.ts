import {UserId} from "./user.entity";
import {UserProfile} from "../vo/user-profile.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export interface UserProps {
  email: string | null;
  accounts: AccountId[];
  profile: Readonly<UserProfile>;
}

export interface RegisterUserProps {
  userId: UserId;
  email: string | null;
}
