import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  maxLength,
} from 'class-validator';

export class GasDto {
  @IsNumber()
  @IsNotEmpty()
  kilometer: number;
  @IsString()
  @IsNotEmpty()
  machineID: string;
  @IsString()
  @IsNotEmpty()
  date: string;

  @IsString()
  @IsNotEmpty()
  time: string;

  @IsNumber()
  @IsNotEmpty()
  gasamount: number;
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  namegasstation: string;

  @IsString()
  @IsOptional()
  @MaxLength(150)
  disc?: string;
  // createdAt: Date;
  // updatedAt: Date;
}
