import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsUUID,
  Matches,
} from 'class-validator';

export class CreateIncomeSourceDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsUUID()
  ownerId: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^#[0-9a-fA-F]{6}$/, {
    message: 'color must be a valid hex color (e.g. #4f46e5)',
  })
  color: string;
}
