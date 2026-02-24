import { Test, TestingModule } from '@nestjs/testing';
import { IncomeSourcesService } from './income-sources.service';
import { PrismaService } from '@/prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';

const mockPrisma = {
  incomeSource: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('IncomeSourcesService', () => {
  let service: IncomeSourcesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IncomeSourcesService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<IncomeSourcesService>(IncomeSourcesService);
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return all income sources for a household', async () => {
      const sources = [{ id: 'src-1', name: 'Job', householdId: 'h1' }];
      mockPrisma.incomeSource.findMany.mockResolvedValue(sources);

      const result = await service.findAll('h1');

      expect(result).toEqual(sources);
      expect(mockPrisma.incomeSource.findMany).toHaveBeenCalledWith({
        where: { householdId: 'h1' },
        orderBy: { createdAt: 'asc' },
      });
    });
  });

  describe('create', () => {
    it('should create an income source', async () => {
      const dto = { name: 'Freelance', ownerId: 'member-1', color: '#06b6d4' };
      const created = {
        id: 'src-new',
        ...dto,
        householdId: 'h1',
        isActive: true,
      };
      mockPrisma.incomeSource.create.mockResolvedValue(created);

      const result = await service.create('h1', dto);

      expect(result).toEqual(created);
      expect(mockPrisma.incomeSource.create).toHaveBeenCalledWith({
        data: { ...dto, householdId: 'h1' },
      });
    });
  });

  describe('update', () => {
    it('should update an existing income source', async () => {
      const existing = { id: 'src-1', householdId: 'h1', name: 'Job' };
      mockPrisma.incomeSource.findUnique.mockResolvedValue(existing);
      mockPrisma.incomeSource.update.mockResolvedValue({
        ...existing,
        name: 'Main Job',
      });

      const result = await service.update('h1', 'src-1', { name: 'Main Job' });

      expect(result.name).toBe('Main Job');
    });

    it('should throw NotFoundException when source not found', async () => {
      mockPrisma.incomeSource.findUnique.mockResolvedValue(null);

      await expect(
        service.update('h1', 'nonexistent', { name: 'X' }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should delete an existing income source', async () => {
      mockPrisma.incomeSource.findUnique.mockResolvedValue({
        id: 'src-1',
        householdId: 'h1',
      });
      mockPrisma.incomeSource.delete.mockResolvedValue({ id: 'src-1' });

      await service.remove('h1', 'src-1');

      expect(mockPrisma.incomeSource.delete).toHaveBeenCalledWith({
        where: { id: 'src-1' },
      });
    });

    it('should throw NotFoundException when source not found', async () => {
      mockPrisma.incomeSource.findUnique.mockResolvedValue(null);

      await expect(service.remove('h1', 'nonexistent')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
