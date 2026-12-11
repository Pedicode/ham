import {
  IsString,
  IsEnum,
  IsOptional,
  IsArray,
  IsDate,
  IsBoolean,
  IsNumber,
  IsMongoId,
  MaxLength,
  IsNotEmpty,
} from 'class-validator';
import { Types } from 'mongoose';
import { Activiation, RepairEnumStatus, TypeUser } from 'src/constanse/enums';
import { MediaDto } from './repair.dto';

export class RequestRepairListDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsString()
  @MaxLength(200)
  @IsOptional()
  description?: string;

  @IsEnum(Activiation)
  status: Activiation;

  @IsOptional()
  @IsEnum(TypeUser)
  userRequest: TypeUser;

  @IsOptional()
  @IsDate()
  createdAt: Date;
}

export class RequestRepairUPdateDto {
  @IsString()
  @MaxLength(100)
  @IsOptional()
  idr: string;
  @IsArray()
  request: RequestRepairListDto[];
}

export class RequestRepairStatusDto {
  @IsEnum(RepairEnumStatus)
  status: RepairEnumStatus;

  @IsMongoId()
  uidRequest: Types.ObjectId;

  @IsDate()
  createdAt: Date;
}

export class DeliveryDto {
  @IsMongoId()
  @IsOptional()
  driverId?: Types.ObjectId;

  @IsBoolean()
  @IsOptional()
  DtoD?: boolean;

  @IsString()
  @MaxLength(200)
  @IsOptional()
  description?: string;

  @IsDate()
  createdAt: Date;
}

export class DateActionDto {
  @IsDate()
  @IsOptional()
  finishedAt?: Date;

  @IsDate()
  @IsOptional()
  acceptanceAt?: Date;

  @IsDate()
  @IsOptional()
  sendToRepairAt?: Date;
}

export class RequestRepairDto {
  @IsMongoId()
  machineID: Types.ObjectId;

  @IsMongoId()
  @IsOptional()
  fleetId?: Types.ObjectId;

  @IsMongoId()
  @IsOptional()
  driverId?: Types.ObjectId;

  @IsMongoId()
  uidRequest: Types.ObjectId;

  @IsMongoId()
  @IsOptional()
  repairManagerId?: Types.ObjectId;

  @IsMongoId()
  @IsOptional()
  repairId?: Types.ObjectId;

  @IsArray()
  requestRepairList: RequestRepairListDto[];

  @IsArray()
  status: RequestRepairStatusDto[];

  @IsOptional()
  delivery?: DeliveryDto;

  @IsOptional()
  dateAction?: DateActionDto;

  @IsDate()
  createdAt: Date;
}

export class DtoSendToRepair {
  @IsString()
  @MaxLength(100)
  @IsNotEmpty()
  idr: string;
  @IsString()
  @MaxLength(100)
  @IsNotEmpty()
  idt: string;
  @IsString()
  @MaxLength(20)
  @IsNotEmpty()
  date: string;
}

export class DtoFinalRequest {
  @IsString()
  @MaxLength(100)
  @IsNotEmpty()
  idr: string;
  @IsNotEmpty()
  status: RepairEnumStatus;
}

export class CreateRepairRequestDto {
  @IsString()
  @IsNotEmpty()
  idr: string;

  @IsString()
  @IsNotEmpty()
  idrequestItem: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  feeRepairman: string;

  @IsString()
  finalfee: string;

  @IsString()
  @IsNotEmpty()
  startAt: string;

  @IsString()
  endAt: string;

  @IsArray()
  media: MediaDto[];

  @IsString()
  metamedia?: string;
}

export class CreateEquepmentDto {
  @IsString()
  @IsNotEmpty()
  idr: string;

  @IsString()
  @IsNotEmpty()
  idrequestItem: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  orginalfee: string;

  @IsString()
  finalfee: string;

  @IsString()
  type: string;

  @IsArray()
  media: MediaDto[];

  @IsString()
  metamedia?: string;
}
