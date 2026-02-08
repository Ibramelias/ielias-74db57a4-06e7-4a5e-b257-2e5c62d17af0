import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;

  beforeEach(() => {
    guard = new JwtAuthGuard();
  });

  it('instantiates', () => {
    expect(guard).toBeDefined();
  });

  it('is a JwtAuthGuard', () => {
    expect(guard).toBeInstanceOf(JwtAuthGuard);
  });
});
