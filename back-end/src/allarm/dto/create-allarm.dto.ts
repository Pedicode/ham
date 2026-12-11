import {
  IsEnum,
  IsNotEmpty,
  IsString,
  IsDateString,
  IsOptional,
  IsDate,
} from 'class-validator';
import { AllarmStatuse, TypeAllarmStatuse } from 'src/constanse/enums';

export class CreateAllarmDto {
  @IsString()
  @IsOptional()
  uid?: string; // MongoDB ObjectId as string

  @IsNotEmpty()
  @IsEnum(TypeAllarmStatuse)
  type: TypeAllarmStatuse;

  @IsEnum(AllarmStatuse)
  status?: AllarmStatuse = AllarmStatuse.PENDING;

  @IsOptional()
  @IsString()
  date: string;

  @IsOptional()
  @IsString()
  dateen: Date;

  @IsNotEmpty()
  @IsString()
  time: string;

  @IsNotEmpty()
  @IsString()
  message: string;
}
