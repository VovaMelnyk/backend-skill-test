import { Test, TestingModule } from '@nestjs/testing';
import { IncomeEntriesService } from './income-entries.service';
import { PrismaService } from '@/prisma/prisma.service';
import { NotFoundException, ConflictException } from '@nestjs/common';

const mockPrisma = {
  incomeEntry: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
  incomeSource: {
    findUnique: jest.fn(),
  },
};

describe('IncomeEntriesService', () => {
  let service: IncomeEntriesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IncomeEntriesService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<IncomeEntriesService>(IncomeEntriesService);
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return entries filtered by period', async () => {
      const entries = [{ id: 'e-1', month: '2026-01', amount: 100000 }];
      mockPrisma.incomeEntry.findMany.mockResolvedValue(entries);

      const result = await service.findAll('h1', '2026-01', '2026-03');

      expect(result).toEqual(entries);
      expect(mockPrisma.incomeEntry.findMany).toHaveBeenCalledWith({
        where: {
          source: { householdId: 'h1' },
          month: { gte: '2026-01', lte: '2026-03' },
        },
        orderBy: [{ month: 'asc' }, { amount: 'desc' }],
      });
    });
  });

  describe('create', () => {
    it('should create an income entry', async () => {
      const dto = { sourceId: 'src-1', amount: 150000, month: '2026-01' };
      mockPrisma.incomeSource.findUnique.mockResolvedValue({
        id: 'src-1',
        householdId: 'h1',
        isActive: true,
      });
      mockPrisma.incomeEntry.create.mockResolvedValue({
        id: 'e-new',
        ...dto,
        note: '',
      });

      const result = await service.create('h1', dto);

      expect(result.id).toBe('e-new');
    });

    it('should throw ConflictException on duplicate source+month', async () => {
      const dto = { sourceId: 'src-1', amount: 150000, month: '2026-01' };
      mockPrisma.incomeSource.findUnique.mockResolvedValue({
        id: 'src-1',
        householdId: 'h1',
        isActive: true,
      });
      mockPrisma.incomeEntry.create.mockRejectedValue({ code: 'P2002' });

      await expect(service.create('h1', dto)).rejects.toThrow(
        ConflictException,
      );
    });

    it('should throw NotFoundException when source not in household', async () => {
      const dto = { sourceId: 'src-x', amount: 150000, month: '2026-01' };
      mockPrisma.incomeSource.findUnique.mockResolvedValue(null);

      await expect(service.create('h1', dto)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    it('should update an existing entry', async () => {
      mockPrisma.incomeEntry.findUnique.mockResolvedValue({
        id: 'e-1',
        source: { householdId: 'h1' },
      });
      mockPrisma.incomeEntry.update.mockResolvedValue({
        id: 'e-1',
        amount: 200000,
      });

      const result = await service.update('h1', 'e-1', { amount: 200000 });

      expect(result.amount).toBe(200000);
    });

    it('should throw ConflictException on duplicate source+month', async () => {
      mockPrisma.incomeEntry.findUnique.mockResolvedValue({
        id: 'e-1',
        source: { householdId: 'h1' },
      });
      mockPrisma.incomeEntry.update.mockRejectedValue({ code: 'P2002' });

      await expect(
        service.update('h1', 'e-1', { month: '2026-02' }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw NotFoundException when entry not found', async () => {
      mockPrisma.incomeEntry.findUnique.mockResolvedValue(null);

      await expect(
        service.update('h1', 'nonexistent', { amount: 1 }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete an existing entry', async () => {
      mockPrisma.incomeEntry.findUnique.mockResolvedValue({
        id: 'e-1',
        source: { householdId: 'h1' },
      });
      mockPrisma.incomeEntry.delete.mockResolvedValue({ id: 'e-1' });

      await service.remove('h1', 'e-1');

      expect(mockPrisma.incomeEntry.delete).toHaveBeenCalledWith({
        where: { id: 'e-1' },
      });
    });
  });
});
