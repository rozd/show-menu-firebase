import {UserId} from "./user.entity";

export interface UserProps {
  email: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserProps {
  userId: UserId;
  email: string | null;
}
