import { IsNotEmpty, IsObject, IsString, MaxLength } from 'class-validator';

export class SinginDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(30)
  username: string;
  @IsNotEmpty()
  @IsString()
  @MaxLength(20)
  password: string;
}

export class AutoSinginDto {
  @IsNotEmpty()
  @IsString()
  uid: string;
}
