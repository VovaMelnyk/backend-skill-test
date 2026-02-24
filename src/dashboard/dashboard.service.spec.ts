import { Test, TestingModule } from '@nestjs/testing';
import { DashboardService } from './dashboard.service';
import { PrismaService } from '@/prisma/prisma.service';

const mockPrisma = {
  incomeEntry: {
    findMany: jest.fn(),
  },
  incomeSource: {
    count: jest.fn(),
  },
};

describe('DashboardService', () => {
  let service: DashboardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DashboardService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<DashboardService>(DashboardService);
    jest.clearAllMocks();
  });

  it('should aggregate entries by month', async () => {
    mockPrisma.incomeEntry.findMany.mockResolvedValue([
      { sourceId: 'src-1', amount: 100000, month: '2026-01' },
      { sourceId: 'src-2', amount: 50000, month: '2026-01' },
      { sourceId: 'src-1', amount: 120000, month: '2026-02' },
    ]);
    mockPrisma.incomeSource.count.mockResolvedValue(2);

    const result = await service.getDashboard('h1', '2026-01', '2026-02');

    expect(result.totalIncome).toBe(270000);
    expect(result.months).toHaveLength(2);
    expect(result.months[0].month).toBe('2026-01');
    expect(result.months[0].total).toBe(150000);
    expect(result.months[0].sources['src-1']).toBe(100000);
    expect(result.months[0].sources['src-2']).toBe(50000);
    expect(result.months[1].total).toBe(120000);
  });

  it('should identify top source and percentage', async () => {
    mockPrisma.incomeEntry.findMany.mockResolvedValue([
      { sourceId: 'src-1', amount: 300000, month: '2026-01' },
      { sourceId: 'src-2', amount: 100000, month: '2026-01' },
    ]);
    mockPrisma.incomeSource.count.mockResolvedValue(2);

    const result = await service.getDashboard('h1', '2026-01', '2026-01');

    expect(result.topSourceId).toBe('src-1');
    expect(result.topSourcePercentage).toBe(75);
  });

  it('should return empty dashboard when no entries', async () => {
    mockPrisma.incomeEntry.findMany.mockResolvedValue([]);
    mockPrisma.incomeSource.count.mockResolvedValue(0);

    const result = await service.getDashboard('h1', '2026-01', '2026-12');

    expect(result.totalIncome).toBe(0);
    expect(result.months).toHaveLength(0);
    expect(result.topSourceId).toBe('');
    expect(result.topSourcePercentage).toBe(0);
  });

  it('should filter by ownerId when provided', async () => {
    mockPrisma.incomeEntry.findMany.mockResolvedValue([]);
    mockPrisma.incomeSource.count.mockResolvedValue(0);

    await service.getDashboard('h1', '2026-01', '2026-12', 'member-1');

    expect(mockPrisma.incomeEntry.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          source: expect.objectContaining({ ownerId: 'member-1' }),
        }),
      }),
    );
  });
});
