import {
  IsUUID,
  IsInt,
  IsPositive,
  IsString,
  Matches,
  IsOptional,
} from 'class-validator';

export class CreateIncomeEntryDto {
  @IsUUID()
  sourceId: string;

  @IsInt()
  @IsPositive()
  amount: number;

  @IsString()
  @Matches(/^\d{4}-\d{2}$/, { message: 'month must be in YYYY-MM format' })
  month: string;

  @IsOptional()
  @IsString()
  note?: string;
}
