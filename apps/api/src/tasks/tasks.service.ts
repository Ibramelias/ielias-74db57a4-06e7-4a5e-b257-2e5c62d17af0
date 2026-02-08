import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Task } from '../entities/task.entity';
import { Organization } from '../entities/organization.entity';
import { CreateTaskDto, UpdateTaskDto, UserRole } from '@task-mgmt/data';
import { JwtPayload } from '@task-mgmt/auth';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
    @InjectRepository(Organization)
    private orgRepo: Repository<Organization>
  ) {}

  private async getOrgIds(organizationId: string, role: UserRole): Promise<string[]> {
    const org = await this.orgRepo.findOne({ where: { id: organizationId } });
    if (!org) return [];

    const ids = [organizationId];
    // include parent or children (2-level hierarchy)
    if (org.parentId) {
      ids.push(org.parentId);
    } else {
      const children = await this.orgRepo.find({ where: { parentId: organizationId } });
      children.forEach((c) => ids.push(c.id));
    }

    return ids;
  }

  async create(dto: CreateTaskDto, user: JwtPayload) {
    const orgIds = await this.getOrgIds(user.organizationId, user.role as UserRole);
    if (!orgIds.includes(user.organizationId)) {
      throw new ForbiddenException('Cannot create task in this organization');
    }

    const task = this.taskRepo.create({
      title: dto.title,
      description: dto.description ?? '',
      status: dto.status,
      category: dto.category,
      organizationId: user.organizationId,
      createdById: user.sub,
      priority: dto.priority ?? 0,
    });
    return this.taskRepo.save(task);
  }

  async findAll(user: JwtPayload, category?: string, status?: string) {
    const orgIds = await this.getOrgIds(user.organizationId, user.role as UserRole);

    const qb = this.taskRepo
      .createQueryBuilder('task')
      .where('task.organizationId IN (:...orgIds)', { orgIds })
      .orderBy('task.priority', 'ASC')
      .addOrderBy('task.createdAt', 'DESC');

    if (category) {
      qb.andWhere('task.category = :category', { category });
    }
    if (status) {
      qb.andWhere('task.status = :status', { status });
    }

    return qb.getMany();
  }

  async findOne(id: string, user: JwtPayload) {
    const orgIds = await this.getOrgIds(user.organizationId, user.role as UserRole);
    const task = await this.taskRepo.findOne({
      where: { id, organizationId: In(orgIds) },
    });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async update(id: string, dto: UpdateTaskDto, user: JwtPayload) {
    const task = await this.findOne(id, user);
    Object.assign(task, dto);
    return this.taskRepo.save(task);
  }

  async remove(id: string, user: JwtPayload) {
    const task = await this.findOne(id, user);
    await this.taskRepo.remove(task);
    return { deleted: true };
  }
}
