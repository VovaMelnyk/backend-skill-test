import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { QueryDashboardDto } from './dto/query-dashboard.dto';

const HOUSEHOLD_ID = 'household-1';

@Controller('v1/dashboard')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get()
  getDashboard(@Query() query: QueryDashboardDto) {
    return this.service.getDashboard(
      HOUSEHOLD_ID,
      query.startMonth,
      query.endMonth,
      query.ownerId,
    );
  }
}
