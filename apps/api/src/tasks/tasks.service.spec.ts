import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Task } from '../entities/task.entity';
import { Organization } from '../entities/organization.entity';
import { UserRole } from '@task-mgmt/data';

const adminUser = {
  sub: 'user-1',
  email: 'admin@acme.com',
  organizationId: 'org-1',
  role: UserRole.Admin,
};

describe('TasksService', () => {
  let service: TasksService;
  let taskRepo: any;
  let orgRepo: any;
  let qb: any;

  beforeEach(async () => {
    qb = {
      where: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      addOrderBy: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getMany: jest.fn().mockResolvedValue([]),
    };
    taskRepo = {
      create: jest.fn((d: any) => d),
      save: jest.fn((t: any) => ({ ...t, id: 'task-1' })),
      findOne: jest.fn(),
      find: jest.fn(),
      createQueryBuilder: jest.fn(() => qb),
      remove: jest.fn(),
    };
    orgRepo = {
      findOne: jest.fn(),
      find: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: getRepositoryToken(Task), useValue: taskRepo },
        { provide: getRepositoryToken(Organization), useValue: orgRepo },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  it('exists', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('fetches tasks for the users org', async () => {
      orgRepo.findOne.mockResolvedValue({ id: 'org-1', parentId: null });
      orgRepo.find.mockResolvedValue([]);
      qb.getMany.mockResolvedValue([{ id: 't1', title: 'Task 1' }]);

      const res = await service.findAll(adminUser as any);
      expect(res).toHaveLength(1);
      expect(res[0].title).toBe('Task 1');
    });
  });

  describe('update', () => {
    it('throws when task not found', async () => {
      orgRepo.findOne.mockResolvedValue({ id: 'org-1', parentId: null });
      orgRepo.find.mockResolvedValue([]);
      taskRepo.findOne.mockResolvedValue(null);

      await expect(service.update('bad-id', { title: 'New' }, adminUser as any)).rejects.toThrow(
        NotFoundException
      );
    });
  });
});
