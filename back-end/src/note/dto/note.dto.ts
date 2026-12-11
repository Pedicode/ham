import {
  IsEnum,
  IsMongoId,
  IsDate,
  IsString,
  IsArray,
  ValidateNested,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ChatStatuse, ChatTypeFile } from 'src/constanse/enums';
import { MediaDto } from 'src/repair/dto/repair.dto';
import { ChatContactDto, ChatStatusDto } from 'src/chat/dto/chat.dto';

export class NoteContactDto {
  @IsString()
  contact: string;
  @IsEnum(ChatTypeFile)
  noteType: ChatTypeFile;

  @IsString()
  @IsOptional()
  machineID: string;
}

export class noteDto {
  @IsMongoId()
  uid: string;

  @ValidateNested({ each: true })
  @IsOptional()
  @Type(() => NoteContactDto)
  noteContact: NoteContactDto;

  @IsString()
  @IsOptional()
  metamedia?: string;

  @IsString()
  @IsOptional()
  machineID: string;
}
