import { Type } from 'class-transformer';
import {
  IsString,
  IsEnum,
  IsOptional,
  IsArray,
  IsDate,
  IsNumber,
  IsMongoId,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';
import { Types } from 'mongoose';
import { Activiation, TypeEquepment, TypeOfConside } from 'src/constanse/enums';

export class MediaDto {
  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  type: string;

  @IsString()
  path: string;
}

export class EquepmentListDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(TypeEquepment)
  type?: TypeEquepment;

  @IsOptional()
  @IsNumber()
  orginalfee?: number;

  @IsOptional()
  @IsNumber()
  finalfee?: number;

  @IsOptional()
  media?: MediaDto[];

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  createdAt?: Date;
}

export class RepairmentDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;
  @IsOptional()
  @IsNumber()
  feeRepairman?: number;

  @IsOptional()
  @IsNumber()
  finalfee?: number;

  @IsOptional()
  media?: MediaDto[];

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  startAt?: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  endAt?: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  createdAt?: Date;
}

export class ConsideringDto {
  @IsString()
  @IsNotEmpty()
  idr: string;

  @IsString()
  @IsNotEmpty()
  idrequestItem: string;

  @IsString()
  @IsOptional()
  idConsider: string;

  @IsString()
  @IsOptional()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  feeRepairman?: string;

  @IsOptional()
  @IsString()
  finalfee?: string;

  @IsOptional()
  media?: MediaDto[];

  @IsOptional()
  @IsEnum(TypeOfConside)
  typeOfConsider: TypeOfConside;
}

export class DtoDeleteImageInitialRequest {
  @IsString()
  @IsMongoId()
  @IsNotEmpty()
  idConsider: string;
  @IsString()
  @IsMongoId()
  @IsNotEmpty()
  idImage: string;
  @IsString()
  @IsMongoId()
  @IsNotEmpty()
  idr: string;
  @IsString()
  @IsMongoId()
  @IsNotEmpty()
  idrequestItem: string;
  @IsString()
  @IsOptional()
  description: string;
}

export class DtoFinishedInitialRequestTech {
  @IsString()
  @IsNotEmpty()
  idrequest: string;

  @IsNotEmpty()
  idItem: string[];
}
export class IDeleteConsilderingDto {
  @IsString()
  @IsNotEmpty()
  idr: string;
  @IsString()
  @IsNotEmpty()
  idrequestItem: string;
  @IsString()
  @IsNotEmpty()
  idConsider: string;
  @IsOptional()
  status?: Activiation;
}

export class FinishedRepairingItemTechDto {
  @IsString()
  @IsNotEmpty()
  idrequest: string;
  @IsString()
  @IsNotEmpty()
  requestListID: string;
}
