export interface UserProfileDoc {
  id: string;
  createdAt: any;
  updatedAt: any;
  email?: string;
  /** Account ids the user belongs to (maintained by the account-created trigger). */
  accounts?: string[];
}

export interface UserRoleDoc {
  accountIds: string[];
  createdAt?: any;
}

export interface AccountDoc {
  id?: string;
  /** uid of the user who created the account. */
  creator: string;
  name: string;
  createdAt?: any;
  updatedAt?: any;
}
