import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    router = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService, { provide: Router, useValue: router }],
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => httpMock.verify());

  it('creates', () => {
    expect(service).toBeTruthy();
  });

  it('login saves token and redirects', (done) => {
    const res = {
      access_token: 'token123',
      user: { id: '1', email: 'a@b.com', organizationId: 'o1', role: 'admin' },
    };
    service.login('a@b.com', 'pass').subscribe(() => {
      expect(service.getToken()).toBe('token123');
      expect(service.isAuthenticated()).toBe(true);
      expect(service.currentUser()?.email).toBe('a@b.com');
      done();
    });
    const req = httpMock.expectOne('http://localhost:3333/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(res);
  });

  it('logout clears stuff and goes to login', () => {
    localStorage.setItem('task_mgmt_token', 'x');
    localStorage.setItem('task_mgmt_user', '{}');
    service.logout();
    expect(service.getToken()).toBeNull();
    expect(service.isAuthenticated()).toBe(false);
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});
