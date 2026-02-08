import { IsString, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { TaskCategory, TaskStatus } from '../interfaces';

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;

  @IsEnum(TaskCategory)
  @IsOptional()
  category?: TaskCategory;

  @IsNumber()
  @IsOptional()
  priority?: number;
}
