import { IsNotEmpty, IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateTechnicianDto {
  @IsNotEmpty()
  @IsString()
  uid: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  imageprofile?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  filed?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  description?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  centrUsername: string;
}
