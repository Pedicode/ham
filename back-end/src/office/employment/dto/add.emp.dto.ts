import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Roles } from 'src/constanse/enums';

export class WorkshopDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  code: string;
}
export class DtoEmployeInput {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(11)
  mobile: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  semat: string;
  @IsArray()
  menu: string[];

  @IsOptional()
  @IsEnum(Roles, { each: true })
  @IsString()
  role: Roles;

  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Roles, { each: true }) // اعتبارسنجی اینکه هر عضو از enum Roles باشد
  roles: Roles[];

  @IsArray()
  @ArrayNotEmpty()
  wid: string[];

  @ValidateNested()
  @Type(() => WorkshopDto)
  workshop?: WorkshopDto;
}
export class AddEmployeGroupDTO {
  @IsString()
  @IsNotEmpty()
  name: string;
  @IsString()
  @IsOptional()
  id: string;
  @IsString()
  @IsNotEmpty()
  creator: string;
  @IsArray()
  members: string[];
}
export class EditDtoEmployeInput {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(11)
  mobile: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  semat: string;

  @IsArray()
  @ArrayNotEmpty()
  wid: string[];

  @IsString()
  @IsNotEmpty()
  id: string;
  // @IsArray()
  // menu: string[];

  @IsArray()
  roles: string[];

  @IsString()
  @IsNotEmpty()
  status: string;
}
export class EditDtoEmployeMenu {
  @IsString()
  @IsNotEmpty()
  id: string;

  @IsArray()
  menu: string[];
}
export class DTOAddSatuff {
  @IsString()
  @IsNotEmpty()
  eid: string;
  @IsString()
  @IsNotEmpty()
  sid: string;
  @IsString()
  @IsNotEmpty()
  action: string;
}

export class CreateWorkshopDto {
  @IsOptional()
  @IsString()
  uid?: string;

  @IsOptional()
  @IsString()
  _id?: string;
  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  @IsNotEmpty()
  name: string;
  @IsString()
  @IsNotEmpty()
  type: string;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  code: string;
}
