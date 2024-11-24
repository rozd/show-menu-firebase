import {UserId} from "../../../users/domain/entity/user.entity";

export interface AccountProps {
  name: string
  creator: UserId
}
