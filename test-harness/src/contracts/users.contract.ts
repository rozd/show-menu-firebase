export interface UserProfileDoc {
  id: string;
  createdAt: any;
  updatedAt: any;
  email?: string;
}

export interface UserRoleDoc {
  accountIds: string[];
  createdAt?: any;
}

export interface AccountDoc {
  id: string;
  userIds: string[];
  createdAt?: any;
  updatedAt?: any;
}
