import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuditService } from './audit.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard, RequirePermissions, Permission } from '@task-mgmt/auth';

@Controller('audit-log')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@RequirePermissions(Permission.AuditLogRead)
export class AuditController {
  constructor(private auditService: AuditService) {}

  @Get()
  findAll(@Query('limit') limit?: string) {
    return this.auditService.findAll(limit ? parseInt(limit, 10) : 100);
  }
}
