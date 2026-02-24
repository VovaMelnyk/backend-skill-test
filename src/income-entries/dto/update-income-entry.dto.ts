import {
  IsInt,
  IsPositive,
  IsString,
  Matches,
  IsOptional,
} from 'class-validator';

export class UpdateIncomeEntryDto {
  @IsOptional()
  @IsInt()
  @IsPositive()
  amount?: number;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}-\d{2}$/, { message: 'month must be in YYYY-MM format' })
  month?: string;

  @IsOptional()
  @IsString()
  note?: string;
}
