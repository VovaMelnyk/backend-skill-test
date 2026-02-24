import { IsString, IsOptional, IsUUID, Matches } from 'class-validator';

export class QueryDashboardDto {
  @IsString()
  @Matches(/^\d{4}-\d{2}$/, {
    message: 'startMonth must be in YYYY-MM format',
  })
  startMonth: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}$/, {
    message: 'endMonth must be in YYYY-MM format',
  })
  endMonth: string;

  @IsOptional()
  @IsUUID()
  ownerId?: string;
}
