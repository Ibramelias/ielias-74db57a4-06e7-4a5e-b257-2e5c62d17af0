import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { authGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';

describe('authGuard', () => {
  let mockAuth: { isAuthenticated: jasmine.Spy };
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    mockAuth = { isAuthenticated: jasmine.createSpy('isAuthenticated') };
    router = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: mockAuth },
        { provide: Router, useValue: router },
      ],
    });
  });

  it('lets you through when authed', () => {
    mockAuth.isAuthenticated.and.returnValue(true);
    const res = TestBed.runInInjectionContext(() =>
      authGuard(null as any, { url: '' } as any)
    );
    expect(res).toBe(true);
  });

  it('sends you to login when not authed', () => {
    mockAuth.isAuthenticated.and.returnValue(false);
    const res = TestBed.runInInjectionContext(() =>
      authGuard(null as any, { url: '' } as any)
    );
    expect(res).toBe(false);
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});
