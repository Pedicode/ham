import {
  IsEnum,
  IsMongoId,
  IsDate,
  IsString,
  IsArray,
  ValidateNested,
  IsOptional,
  IsNotEmpty,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ChatStatuse, ChatTypeFile } from 'src/constanse/enums';
import { MediaDto } from 'src/repair/dto/repair.dto';

export class ChatStatusDto {
  @IsEnum(ChatStatuse)
  status: ChatStatuse;

  @IsMongoId()
  uidRequest: string;
}

export class ChatContactDto {
  @IsString()
  contact: string;

  @IsEnum(ChatTypeFile)
  chatType: ChatTypeFile;

  @IsMongoId()
  sender: string;

  @IsMongoId()
  reciver: string;
}

export class ChatDto {
  @IsString()
  @IsNotEmpty()
  sender: string;

  @IsString()
  @IsOptional()
  idreciverUser: string;

  @IsString()
  reciver: string;

  @ValidateNested({ each: true })
  @IsOptional()
  @Type(() => ChatStatusDto)
  chatStatuse: ChatStatusDto;

  @ValidateNested({ each: true })
  @IsOptional()
  @Type(() => ChatContactDto)
  chatContact: ChatContactDto;

  @IsString()
  @IsOptional()
  metamedia?: string;
}

export class ConatcDTOContact {
  @IsMongoId()
  eid: string;
}

export class IChatContactSendDTO {
  @IsString()
  @IsNotEmpty()
  gid: string;
  @IsString()
  contact: string | string[];
  @IsEnum(ChatTypeFile)
  @IsNotEmpty()
  chatType: ChatTypeFile;
  @IsString()
  @IsNotEmpty()
  sender: string;
  @IsString()
  @IsOptional()
  metamedia?: string;
}
