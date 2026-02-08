export interface IUser {
  id: string;
  email: string;
  passwordHash: string;
  organizationId: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  Owner = 'owner',
  Admin = 'admin',
  Viewer = 'viewer',
}
