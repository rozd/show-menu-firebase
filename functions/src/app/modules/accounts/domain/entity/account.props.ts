import {UserId} from "../../../users/domain/entity/user.entity";

export interface AccountProps {
  userIds: UserId[];
}

export interface CreateAccountProps {
  creator: string;
}
