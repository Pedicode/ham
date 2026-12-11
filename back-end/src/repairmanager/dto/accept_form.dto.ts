import {
  IsArray,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { IMedia } from 'src/repair/interface/repair.interface';

export class CreateSubGroupAcceptFormDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  typeMachine: string[];
}
export class CreateChekListDto {
  @IsString()
  @IsNotEmpty()
  repairManagerId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSubGroupAcceptFormDto)
  sugroup: CreateSubGroupAcceptFormDto[];
}

export class ResultOfAcceptDto {
  // 状态，字符串类型，不能为空，最大长度为20
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  status: string;
  // 标题，字符串类型，不能为空，最大长度为100
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;
  // 描述，字符串类型，不能为空，最大长度为200，可以为空
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  description?: string;
}
export class IAcceptFormDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  idr: string;
  @IsString()
  ida: string;
  @IsString()
  metaresult: string;
  @IsString()
  metamedia?: string;
}

export class ModifyAcceprDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  action: string;

  @IsArray()
  @IsOptional()
  @Type(() => CreateSubGroupAcceptFormDto)
  sugroup: CreateSubGroupAcceptFormDto;

  @IsString()
  id: string;

  @IsString()
  @IsOptional()
  subId: string;
}
