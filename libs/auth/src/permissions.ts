import { UserRole } from '@task-mgmt/data';

export enum Permission {
  TaskCreate = 'task:create',
  TaskRead = 'task:read',
  TaskUpdate = 'task:update',
  TaskDelete = 'task:delete',
  AuditLogRead = 'audit:read',
}

// owner/admin can do everything, viewer is read-only
export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  [UserRole.Owner]: [
    Permission.TaskCreate,
    Permission.TaskRead,
    Permission.TaskUpdate,
    Permission.TaskDelete,
    Permission.AuditLogRead,
  ],
  [UserRole.Admin]: [
    Permission.TaskCreate,
    Permission.TaskRead,
    Permission.TaskUpdate,
    Permission.TaskDelete,
    Permission.AuditLogRead,
  ],
  [UserRole.Viewer]: [Permission.TaskRead],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function getRoleHierarchyLevel(role: UserRole): number {
  const levels: Record<UserRole, number> = {
    [UserRole.Owner]: 3,
    [UserRole.Admin]: 2,
    [UserRole.Viewer]: 1,
  };
  return levels[role] ?? 0;
}
