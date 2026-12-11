import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { RepairEnumStatus } from 'src/constanse/enums';

export class IActionStatus {
  @IsString()
  @MaxLength(100)
  @IsNotEmpty()
  idr: string;

  @IsEnum(RepairEnumStatus)
  @IsNotEmpty()
  status: RepairEnumStatus;
}
export class DtoSendToAccept {
  @IsString()
  @MaxLength(100)
  @IsNotEmpty()
  idr: string;

  @IsEnum(RepairEnumStatus)
  @IsNotEmpty()
  status: RepairEnumStatus;

  @IsString()
  @MaxLength(20)
  @IsNotEmpty()
  date: string;
}
