import {
  IsNotEmpty,
  IsString,
  MaxLength,
  IsDateString,
  IsMongoId,
  IsNumber,
  IsOptional,
} from 'class-validator';

export class CreateReportMachineDto {
  @IsOptional()
  uid: string;

  @IsMongoId()
  @IsNotEmpty()
  machineID: string;

  @IsString()
  @MaxLength(9)
  @IsNotEmpty()
  date: string;

  @IsDateString()
  @IsNotEmpty()
  timeStart: Date; // "2025-07-18T13:15:00Z"

  @IsDateString()
  @IsNotEmpty()
  timeEnd: Date;

  @IsNumber()
  @IsNotEmpty()
  kilometer: number;

  @IsString()
  @MaxLength(150)
  @IsNotEmpty()
  disc: string;

  @IsString()
  @MaxLength(60)
  @IsNotEmpty()
  director: string;

  @IsString()
  @MaxLength(60)
  @IsNotEmpty()
  place: string;
}
