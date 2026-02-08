import { UserRole } from '@task-mgmt/data';
import { Permission, hasPermission, getRoleHierarchyLevel } from './permissions';

describe('permissions', () => {
  describe('hasPermission', () => {
    it('owner can do everything', () => {
      expect(hasPermission(UserRole.Owner, Permission.TaskCreate)).toBe(true);
      expect(hasPermission(UserRole.Owner, Permission.TaskDelete)).toBe(true);
      expect(hasPermission(UserRole.Owner, Permission.AuditLogRead)).toBe(true);
    });

    it('admin gets task + audit', () => {
      expect(hasPermission(UserRole.Admin, Permission.TaskCreate)).toBe(true);
      expect(hasPermission(UserRole.Admin, Permission.AuditLogRead)).toBe(true);
    });

    it('viewer is read-only', () => {
      expect(hasPermission(UserRole.Viewer, Permission.TaskRead)).toBe(true);
      expect(hasPermission(UserRole.Viewer, Permission.TaskCreate)).toBe(false);
      expect(hasPermission(UserRole.Viewer, Permission.TaskDelete)).toBe(false);
      expect(hasPermission(UserRole.Viewer, Permission.AuditLogRead)).toBe(false);
    });
  });

  describe('getRoleHierarchyLevel', () => {
    it('owner=3, admin=2, viewer=1', () => {
      expect(getRoleHierarchyLevel(UserRole.Owner)).toBe(3);
      expect(getRoleHierarchyLevel(UserRole.Admin)).toBe(2);
      expect(getRoleHierarchyLevel(UserRole.Viewer)).toBe(1);
    });
  });
});
