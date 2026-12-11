import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { StatusTask, TypeTask } from 'src/constanse/enums';

export class CreateTaskDto {
  @IsEnum(TypeTask)
  @IsNotEmpty()
  typetask: TypeTask;

  @IsString()
  @IsNotEmpty()
  @MaxLength(130)
  task: string;

  @IsString()
  @IsNotEmpty()
  asinguser: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(11)
  date: string;
  @IsString()
  @IsOptional()
  dateen: string;
}

export class EditTaskDto {
  @IsEnum(TypeTask)
  @IsOptional()
  typetask: TypeTask;

  @IsString()
  @IsOptional()
  @MaxLength(130)
  task: string;

  @IsString()
  @IsNotEmpty()
  action: string;

  @IsString()
  @IsOptional()
  @MaxLength(11)
  date: string;

  @IsString()
  @IsOptional()
  dateen: string;

  @IsString()
  _id: string;
}
export class CreateReportDto {
  @IsString()
  @IsNotEmpty()
  contact: string;
}

export class IConatcTaskDTO {
  @IsString()
  @IsNotEmpty()
  contact: string;
  @IsString()
  @IsNotEmpty()
  idt: string;
  @IsString()
  @IsNotEmpty()
  reciver: string;
}
export class StatusTaskDTO {
  @IsString()
  @IsNotEmpty()
  idt: string;

  @IsEnum(StatusTask)
  @IsNotEmpty()
  status: StatusTask;
}

export class IReactionDTO {
  @IsString()
  @IsNotEmpty()
  idr: string;
  @IsString()
  @IsNotEmpty()
  ids: string;
  @IsString()
  @IsNotEmpty()
  emoji: string;
}
