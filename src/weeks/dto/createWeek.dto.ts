import { IsArray, IsNotEmpty, IsString } from 'class-validator';
import { Days } from '../schemas/weeks.schema';

export class CreateWeekDto {
  @IsString()
  @IsNotEmpty()
  readonly name: string;

  @IsString()
  readonly notes: string;

  @IsArray()
  readonly days: Days[];
}
