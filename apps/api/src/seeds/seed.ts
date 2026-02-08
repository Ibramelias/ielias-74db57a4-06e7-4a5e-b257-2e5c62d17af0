import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { Organization } from '../entities/organization.entity';
import { Task } from '../entities/task.entity';
import { UserRole, TaskStatus, TaskCategory } from '@task-mgmt/data';

async function seed() {
  const dataSource = new DataSource({
    type: 'better-sqlite3',
    database: 'data/task-management.db',
    entities: [User, Organization, Task],
    synchronize: true,
  });

  await dataSource.initialize();

  const orgRepo = dataSource.getRepository(Organization);
  const userRepo = dataSource.getRepository(User);
  const taskRepo = dataSource.getRepository(Task);

  // Create root org and child org
  let rootOrg = await orgRepo.findOne({ where: { name: 'Acme Corp' } });
  if (!rootOrg) {
    rootOrg = orgRepo.create({ name: 'Acme Corp', parentId: null });
    rootOrg = await orgRepo.save(rootOrg);
    console.log('created root org');
  }

  let childOrg = await orgRepo.findOne({ where: { name: 'Acme Engineering' } });
  if (!childOrg) {
    childOrg = orgRepo.create({ name: 'Acme Engineering', parentId: rootOrg.id });
    childOrg = await orgRepo.save(childOrg);
    console.log('created child org');
  }

  const passwordHash = await bcrypt.hash('password123', 10);

  const users = [
    { email: 'owner@acme.com', role: UserRole.Owner, org: rootOrg },
    { email: 'admin@acme.com', role: UserRole.Admin, org: rootOrg },
    { email: 'viewer@acme.com', role: UserRole.Viewer, org: rootOrg },
    { email: 'admin@engineering.acme.com', role: UserRole.Admin, org: childOrg },
  ];

  for (const u of users) {
    let user = await userRepo.findOne({ where: { email: u.email } });
    if (!user) {
      user = userRepo.create({
        email: u.email,
        passwordHash,
        organizationId: u.org.id,
        role: u.role,
      });
      await userRepo.save(user);
      console.log(`  + ${u.email}`);
    }
  }

  const owner = await userRepo.findOne({ where: { email: 'owner@acme.com' } });
  if (owner) {
    const existing = await taskRepo.count();
    if (existing === 0) {
      await taskRepo.save([
        taskRepo.create({
          title: 'Setup project',
          description: 'Initialize the codebase',
          status: TaskStatus.Done,
          category: TaskCategory.Work,
          priority: 0,
          organizationId: rootOrg.id,
          createdById: owner.id,
        }),
        taskRepo.create({
          title: 'Review PRs',
          description: 'Code review for Q1 release',
          status: TaskStatus.InProgress,
          category: TaskCategory.Work,
          priority: 1,
          organizationId: rootOrg.id,
          createdById: owner.id,
        }),
        taskRepo.create({
          title: 'Grocery shopping',
          description: 'Buy weekly supplies',
          status: TaskStatus.Todo,
          category: TaskCategory.Personal,
          priority: 2,
          organizationId: rootOrg.id,
          createdById: owner.id,
        }),
      ]);
      console.log('added sample tasks');
    }
  }

  await dataSource.destroy();
  console.log('done');
}

seed().catch(console.error);
