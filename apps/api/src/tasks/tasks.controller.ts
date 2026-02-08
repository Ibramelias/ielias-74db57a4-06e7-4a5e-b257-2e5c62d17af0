import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto } from '@task-mgmt/data';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard, RequirePermissions, CurrentUser, Permission } from '@task-mgmt/auth';
import { JwtPayload } from '@task-mgmt/auth';
import { AuditService } from '../audit/audit.service';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(
    private tasksService: TasksService,
    private auditService: AuditService
  ) {}

  @Post()
  @UseGuards(PermissionsGuard)
  @RequirePermissions(Permission.TaskCreate)
  async create(@Body() dto: CreateTaskDto, @CurrentUser() user: JwtPayload, @CurrentUser('sub') userId: string) {
    const task = await this.tasksService.create(dto, user);
    await this.auditService.log({
      userId,
      action: 'TASK_CREATE',
      resourceType: 'task',
      resourceId: task.id,
      details: JSON.stringify({ title: task.title }),
    });
    return task;
  }

  @Get()
  @UseGuards(PermissionsGuard)
  @RequirePermissions(Permission.TaskRead)
  async findAll(
    @CurrentUser() user: JwtPayload,
    @Query('category') category?: string,
    @Query('status') status?: string
  ) {
    return this.tasksService.findAll(user, category, status);
  }

  @Put(':id')
  @UseGuards(PermissionsGuard)
  @RequirePermissions(Permission.TaskUpdate)
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateTaskDto,
    @CurrentUser() user: JwtPayload,
    @CurrentUser('sub') userId: string
  ) {
    const task = await this.tasksService.update(id, dto, user);
    await this.auditService.log({
      userId,
      action: 'TASK_UPDATE',
      resourceType: 'task',
      resourceId: id,
      details: JSON.stringify(dto),
    });
    return task;
  }

  @Delete(':id')
  @UseGuards(PermissionsGuard)
  @RequirePermissions(Permission.TaskDelete)
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: JwtPayload,
    @CurrentUser('sub') userId: string
  ) {
    await this.tasksService.remove(id, user);
    await this.auditService.log({
      userId,
      action: 'TASK_DELETE',
      resourceType: 'task',
      resourceId: id,
      details: undefined,
    });
    return { deleted: true };
  }
}
