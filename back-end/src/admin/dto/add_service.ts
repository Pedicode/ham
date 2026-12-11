import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsNumber,
  IsArray,
  ValidateNested,
  MaxLength,
} from 'class-validator';
import { AllarmStatus } from 'src/constanse/enums';
export class ServiceDTO {
  @IsString()
  @IsOptional()
  _id: string;
  @IsString()
  @IsOptional()
  action: string;
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  @MaxLength(150)
  name: string;
  @IsNotEmpty()
  @IsOptional()
  @IsNumber()
  duration: string[];
}
export class ServicesDto {
  @IsNotEmpty()
  @IsString()
  service: string;

  @IsNotEmpty()
  @IsString()
  nameGoods: string;

  @IsOptional()
  @IsString()
  fee?: string;

  @IsOptional()
  @IsNumber()
  deline?: number;

  @IsOptional()
  @IsNumber()
  needChange?: number;

  allarmStatus: AllarmStatus;
}

export class OperationDto {
  @Type(() => ServicesDto)
  Services: ServicesDto[];
  @IsNumber()
  kilometer: number;
}
export class CreateStatuseDto {
  @IsString()
  @MaxLength(30)
  @IsNotEmpty()
  username: string;
}
export class CreateChangeOilDto {
  @IsString()
  machineID: string;
  @IsString()
  @IsOptional()
  repairManagerId: string;
  @IsString()
  @IsOptional()
  kilometer: string;
  @IsArray()
  @Type(() => OperationDto)
  operations: OperationDto[];
}
