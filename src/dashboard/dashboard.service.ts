import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { Prisma } from '../../generated/prisma/client';

type MonthlyAggregation = {
  month: string;
  total: number;
  sources: Record<string, number>;
};

type DashboardData = {
  period: { startMonth: string; endMonth: string };
  months: MonthlyAggregation[];
  totalIncome: number;
  activeSourcesCount: number;
  topSourceId: string;
  topSourcePercentage: number;
};

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getDashboard(
    householdId: string,
    startMonth: string,
    endMonth: string,
    ownerId?: string,
  ): Promise<DashboardData> {
    const sourceWhere: Prisma.IncomeSourceWhereInput = { householdId };
    if (ownerId) {
      sourceWhere.ownerId = ownerId;
    }

    const [entries, activeSourcesCount] = await Promise.all([
      this.prisma.incomeEntry.findMany({
        where: {
          source: sourceWhere,
          month: { gte: startMonth, lte: endMonth },
        },
        select: { sourceId: true, amount: true, month: true },
      }),
      this.prisma.incomeSource.count({
        where: { ...sourceWhere, isActive: true },
      }),
    ]);

    // Aggregate by month
    const monthsMap = new Map<string, MonthlyAggregation>();
    const sourceTotals = new Map<string, number>();

    for (const entry of entries) {
      const existing = monthsMap.get(entry.month) ?? {
        month: entry.month,
        total: 0,
        sources: {},
      };
      existing.total += entry.amount;
      existing.sources[entry.sourceId] =
        (existing.sources[entry.sourceId] ?? 0) + entry.amount;
      monthsMap.set(entry.month, existing);

      sourceTotals.set(
        entry.sourceId,
        (sourceTotals.get(entry.sourceId) ?? 0) + entry.amount,
      );
    }

    const months = Array.from(monthsMap.values()).sort((a, b) =>
      a.month.localeCompare(b.month),
    );

    const totalIncome = months.reduce((sum, m) => sum + m.total, 0);

    let topSourceId = '';
    let topSourceAmount = 0;
    for (const [id, amount] of sourceTotals) {
      if (amount > topSourceAmount) {
        topSourceId = id;
        topSourceAmount = amount;
      }
    }

    const topSourcePercentage =
      totalIncome > 0 ? Math.round((topSourceAmount / totalIncome) * 100) : 0;

    return {
      period: { startMonth, endMonth },
      months,
      totalIncome,
      activeSourcesCount,
      topSourceId,
      topSourcePercentage,
    };
  }
}
