import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PermissionsGuard } from './permissions.guard';
import { Permission } from '../permissions';
import { UserRole } from '@task-mgmt/data';

describe('PermissionsGuard', () => {
  let guard: PermissionsGuard;
  let reflector: Reflector;

  const mockCtx = (user: any): ExecutionContext =>
    ({
      switchToHttp: () => ({ getRequest: () => ({ user }) }),
      getHandler: () => ({}),
      getClass: () => ({}),
    }) as any;

  beforeEach(() => {
    reflector = new Reflector();
    guard = new PermissionsGuard(reflector);
  });

  it('passes when no perms required', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(undefined);
    const ctx = mockCtx({ role: UserRole.Viewer });
    expect(guard.canActivate(ctx)).toBe(true);
  });

  it('blows up when user missing', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue([Permission.TaskRead]);
    const ctx = mockCtx(null);

    expect(() => guard.canActivate(ctx)).toThrow(ForbiddenException);
    expect(() => guard.canActivate(ctx)).toThrow('Authentication required');
  });

  it('passes when user has the perm', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue([Permission.TaskRead]);
    const ctx = mockCtx({ role: UserRole.Viewer });
    expect(guard.canActivate(ctx)).toBe(true);
  });

  it('blows up when user lacks perm', () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue([Permission.TaskDelete]);
    const ctx = mockCtx({ role: UserRole.Viewer });

    expect(() => guard.canActivate(ctx)).toThrow(ForbiddenException);
    expect(() => guard.canActivate(ctx)).toThrow('Insufficient permissions');
  });
});
