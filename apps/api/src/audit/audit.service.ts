import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from '../entities/audit-log.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
    private auditRepo: Repository<AuditLog>
  ) {}

  async log(params: {
    userId: string;
    action: string;
    resourceType?: string;
    resourceId?: string;
    details?: string | null;
    ipAddress?: string;
  }) {
    const log = this.auditRepo.create({
      userId: params.userId,
      action: params.action,
      resourceType: params.resourceType ?? undefined,
      resourceId: params.resourceId ?? undefined,
      details: params.details ?? undefined,
      ipAddress: params.ipAddress || '0.0.0.0',
    });
    const saved = await this.auditRepo.save(log);
    // debug - remove in prod
    console.log(`audit ${params.action} ${params.resourceType}/${params.resourceId}`);
    return saved;
  }

  async findAll(limit = 100) {
    return this.auditRepo.find({
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }
}
