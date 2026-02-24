import {
  IsString,
  IsOptional,
  IsNotEmpty,
  MaxLength,
  IsUUID,
  IsBoolean,
  Matches,
} from 'class-validator';

export class UpdateIncomeSourceDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsUUID()
  ownerId?: string;

  @IsOptional()
  @IsString()
  @Matches(/^#[0-9a-fA-F]{6}$/, {
    message: 'color must be a valid hex color',
  })
  color?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
