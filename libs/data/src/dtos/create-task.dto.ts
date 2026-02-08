import { IsString, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { TaskCategory, TaskStatus } from '../interfaces';

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(TaskStatus)
  status: TaskStatus;

  @IsEnum(TaskCategory)
  category: TaskCategory;

  @IsNumber()
  @IsOptional()
  priority?: number;
}
