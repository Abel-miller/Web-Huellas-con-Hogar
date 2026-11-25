import { Injectable } from '@nestjs/common';
import { AnimalStatus } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service.js';
import { computeSummary } from './reports.metrics.js';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async summary() {
    const [activeProfiles, requests] = await Promise.all([
      this.prisma.animal.count({
        where: { status: { in: [AnimalStatus.AVAILABLE, AnimalStatus.IN_PROCESS] } },
      }),
      this.prisma.adoptionRequest.findMany({
        select: { status: true, createdAt: true, firstResponseAt: true },
      }),
    ]);
    return computeSummary(requests, activeProfiles, new Date());
  }
}
