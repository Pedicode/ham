import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Activiation } from 'src/constanse/enums';

export class DtoUpdateRequestState {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  idm: string;
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  idr: string;
  @IsEnum(Activiation)
  @IsNotEmpty()
  status: Activiation;
}
