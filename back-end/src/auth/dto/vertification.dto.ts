import {
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
  minLength,
} from 'class-validator';

export class VertificationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(7)
  @MinLength(7)
  inputCode: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  username: string;
}
