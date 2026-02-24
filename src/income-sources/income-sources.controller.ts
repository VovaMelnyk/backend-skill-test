import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
} from '@nestjs/common';
import { IncomeSourcesService } from './income-sources.service';
import { CreateIncomeSourceDto } from './dto/create-income-source.dto';
import { UpdateIncomeSourceDto } from './dto/update-income-source.dto';

// Hardcoded household ID for MVP (no auth)
const HOUSEHOLD_ID = 'household-1';

@Controller('v1/income-sources')
export class IncomeSourcesController {
  constructor(private readonly service: IncomeSourcesService) {}

  @Get()
  findAll() {
    return this.service.findAll(HOUSEHOLD_ID);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateIncomeSourceDto) {
    return this.service.create(HOUSEHOLD_ID, dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateIncomeSourceDto,
  ) {
    return this.service.update(HOUSEHOLD_ID, id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.service.remove(HOUSEHOLD_ID, id);
  }
}
