import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class FiledMachineDto {
  @IsArray()
  @IsNotEmpty()
  pelack;
  @IsString()
  @IsNotEmpty()
  machineID;
  @IsString()
  @MaxLength(120)
  description;
  @IsNotEmpty()
  @IsBoolean()
  owner: boolean;
  @IsNotEmpty()
  @IsNumber()
  kilometer: number;
  @IsArray()
  @IsOptional()
  driverId: any[];

  @IsOptional()
  fleetmanager: string;
  @IsOptional()
  subFleet: string;
}

export class ListAcceptItemRepaired {
  @IsString()
  @IsNotEmpty()
  idReqpaird: string;
  @IsBoolean()
  @IsNotEmpty()
  accept: boolean;
  @IsString()
  @IsNotEmpty()
  sescription: string;
}

export class DeliveryUser {
  @IsString()
  @IsNotEmpty()
  idr: string;
  @IsString()
  @IsOptional()
  nameOther: string;
  @IsString()
  @IsNotEmpty()
  kilometer: string;
  @IsArray()
  listAcceptItemRepaired: ListAcceptItemRepaired[];
}
export class ModifyKilometerDTO {
  @IsString()
  @IsNotEmpty()
  machineID: string;
  @IsString()
  @IsNotEmpty()
  kilometer: string;
}
export class IModifyMachineDTO {
  @IsString()
  @IsNotEmpty()
  _id: string;
  @IsString()
  @IsOptional()
  machineID: string;

  @IsOptional()
  pelack?: Array<string>;
  @IsBoolean()
  @IsOptional()
  owner?: boolean;
  @IsString()
  @IsOptional()
  fleetmanager?: string;
}
