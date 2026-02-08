import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { User } from '../entities/user.entity';
import { UserRole } from '@task-mgmt/data';

describe('AuthService', () => {
  let service: AuthService;
  let userRepo: { findOne: jest.Mock };
  let jwtService: { sign: jest.Mock };

  const fakeUser = {
    id: 'user-1',
    email: 'test@acme.com',
    passwordHash: '$2b$10$hashed',
    organizationId: 'org-1',
    role: UserRole.Admin,
  };

  beforeEach(async () => {
    userRepo = { findOne: jest.fn() };
    jwtService = { sign: jest.fn().mockReturnValue('jwt-token') };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: userRepo },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('is defined', () => {
    expect(service).toBeDefined();
  });

  describe('validateUser', () => {
    it('gives null when user doesnt exist', async () => {
      userRepo.findOne.mockResolvedValue(null);
      const out = await service.validateUser('bad@acme.com', 'pass');
      expect(out).toBeNull();
    });

    it('gives null on wrong password', async () => {
      const bcrypt = require('bcrypt');
      jest.spyOn(bcrypt, 'compare').mockResolvedValue(false);
      userRepo.findOne.mockResolvedValue(fakeUser);
      const out = await service.validateUser('test@acme.com', 'wrong');
      expect(out).toBeNull();
    });

    it('returns user when password matches', async () => {
      const bcrypt = require('bcrypt');
      jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);
      userRepo.findOne.mockResolvedValue(fakeUser);
      const out = await service.validateUser('test@acme.com', 'password123');
      expect(out).toEqual(fakeUser);
    });
  });

  describe('login', () => {
    it('returns token + user payload', async () => {
      const res = await service.login(fakeUser as any);
      expect(res).toEqual({
        access_token: 'jwt-token',
        user: {
          id: fakeUser.id,
          email: fakeUser.email,
          organizationId: fakeUser.organizationId,
          role: fakeUser.role,
        },
      });
      expect(jwtService.sign).toHaveBeenCalledWith({
        sub: fakeUser.id,
        email: fakeUser.email,
        organizationId: fakeUser.organizationId,
        role: fakeUser.role,
      });
    });
  });
});
