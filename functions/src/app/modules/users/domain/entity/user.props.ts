export interface UserProps {
  email: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserProps {
  userId: string;
  email: string | null;
}
