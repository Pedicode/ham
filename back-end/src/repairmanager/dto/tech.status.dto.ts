import { IsEnum, IsNotEmpty, isString, MaxLength } from 'class-validator';
import { Activiation, RepairEnumStatus } from 'src/constanse/enums';

export class IStatusTech {
  @IsNotEmpty()
  @MaxLength(50)
  idt: string;

  @IsNotEmpty()
  @IsEnum(Activiation || RepairEnumStatus)
  status: Activiation | RepairEnumStatus;
}
