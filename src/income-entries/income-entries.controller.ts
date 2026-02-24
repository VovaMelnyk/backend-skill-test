import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import { IncomeEntriesService } from './income-entries.service';
import { CreateIncomeEntryDto } from './dto/create-income-entry.dto';
import { UpdateIncomeEntryDto } from './dto/update-income-entry.dto';
import { QueryIncomeEntriesDto } from './dto/query-income-entries.dto';

const HOUSEHOLD_ID = 'household-1';

@Controller('v1/income-entries')
export class IncomeEntriesController {
  constructor(private readonly service: IncomeEntriesService) {}

  @Get()
  findAll(@Query() query: QueryIncomeEntriesDto) {
    return this.service.findAll(HOUSEHOLD_ID, query.startMonth, query.endMonth);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateIncomeEntryDto) {
    return this.service.create(HOUSEHOLD_ID, dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateIncomeEntryDto,
  ) {
    return this.service.update(HOUSEHOLD_ID, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.service.remove(HOUSEHOLD_ID, id);
  }
}
