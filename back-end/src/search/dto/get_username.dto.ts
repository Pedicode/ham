import { IsEnum, IsNotEmpty, IsString, MAX, MaxLength } from 'class-validator';

export enum PlainSerach {
  FLEET = 'fleet',
  REPAIMANAGMENT = 'repairmanagent',
  DRIVER = 'driver',
  LISTSERVICE = 'listservice',
}

export class GetUsenameDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  search: string;
  @IsNotEmpty()
  @IsEnum(PlainSerach)
  type: PlainSerach;
}
