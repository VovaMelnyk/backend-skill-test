import { Module } from '@nestjs/common';
import { IncomeEntriesController } from './income-entries.controller';
import { IncomeEntriesService } from './income-entries.service';

@Module({
  controllers: [IncomeEntriesController],
  providers: [IncomeEntriesService],
})
export class IncomeEntriesModule {}
