import { Type } from 'class-transformer';
import {
  IsEnum,
  IsOptional,
  IsArray,
  IsDateString,
  IsString,
  IsNotEmpty,
  ValidateNested,
} from 'class-validator';
import { Types } from 'mongoose';
import { BeforAfter } from 'src/constanse/enums';
import { MediaDto } from 'src/repair/dto/repair.dto';
import { Media } from 'src/schemas/repair/repair.schema';

export class CreateOperationDto {
  @IsEnum(BeforAfter)
  befor: BeforAfter;

  @IsArray()
  beformedia: Media[];

  @IsOptional()
  @IsEnum(BeforAfter)
  after?: BeforAfter;

  @IsOptional()
  @IsArray()
  aftermedia?: Media[];

  @IsOptional()
  @IsDateString()
  afterDate?: string;

  @IsOptional()
  @IsString()
  duration?: string;
}

export class CreateCarWashDto {
  @IsNotEmpty()
  pelack: string;
  @IsArray()
  media: MediaDto[];
  @IsString()
  metamedia?: string;
  @IsString()
  repairManagerId: string;
}
