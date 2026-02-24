import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateIncomeSourceDto } from './dto/create-income-source.dto';
import { UpdateIncomeSourceDto } from './dto/update-income-source.dto';

@Injectable()
export class IncomeSourcesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(householdId: string) {
    return this.prisma.incomeSource.findMany({
      where: { householdId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async create(householdId: string, dto: CreateIncomeSourceDto) {
    return this.prisma.incomeSource.create({
      data: { ...dto, householdId },
    });
  }

  async update(householdId: string, id: string, dto: UpdateIncomeSourceDto) {
    await this.findOneOrFail(householdId, id);
    return this.prisma.incomeSource.update({
      where: { id },
      data: dto,
    });
  }

  async remove(householdId: string, id: string) {
    await this.findOneOrFail(householdId, id);
    return this.prisma.incomeSource.delete({ where: { id } });
  }

  private async findOneOrFail(householdId: string, id: string) {
    const source = await this.prisma.incomeSource.findUnique({
      where: { id },
    });
    if (!source || source.householdId !== householdId) {
      throw new NotFoundException(`Income source ${id} not found`);
    }
    return source;
  }
}
