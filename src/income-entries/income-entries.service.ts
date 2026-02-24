import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateIncomeEntryDto } from './dto/create-income-entry.dto';
import { UpdateIncomeEntryDto } from './dto/update-income-entry.dto';

@Injectable()
export class IncomeEntriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(householdId: string, startMonth: string, endMonth: string) {
    return this.prisma.incomeEntry.findMany({
      where: {
        source: { householdId },
        month: { gte: startMonth, lte: endMonth },
      },
      orderBy: [{ month: 'asc' }, { amount: 'desc' }],
    });
  }

  async create(householdId: string, dto: CreateIncomeEntryDto) {
    const source = await this.prisma.incomeSource.findUnique({
      where: { id: dto.sourceId },
    });
    if (!source || source.householdId !== householdId) {
      throw new NotFoundException(`Income source ${dto.sourceId} not found`);
    }
    if (!source.isActive) {
      throw new BadRequestException(`Income source ${dto.sourceId} is inactive`);
    }

    try {
      return await this.prisma.incomeEntry.create({
        data: {
          sourceId: dto.sourceId,
          amount: dto.amount,
          month: dto.month,
          note: dto.note ?? '',
        },
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new ConflictException(
          `Entry for source ${dto.sourceId} in ${dto.month} already exists`,
        );
      }
      throw error;
    }
  }

  async update(householdId: string, id: string, dto: UpdateIncomeEntryDto) {
    await this.findOneOrFail(householdId, id);

    try {
      return await this.prisma.incomeEntry.update({
        where: { id },
        data: dto,
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new ConflictException(
          `Entry for this source+month combination already exists`,
        );
      }
      throw error;
    }
  }

  async remove(householdId: string, id: string) {
    await this.findOneOrFail(householdId, id);
    return this.prisma.incomeEntry.delete({ where: { id } });
  }

  private async findOneOrFail(householdId: string, id: string) {
    const entry = await this.prisma.incomeEntry.findUnique({
      where: { id },
      include: { source: true },
    });
    if (!entry || entry.source.householdId !== householdId) {
      throw new NotFoundException(`Income entry ${id} not found`);
    }
    return entry;
  }
}
