import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class MachineFieldDto {
  @IsString()
  @IsOptional()
  _id: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  typeMachein: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  type: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  description: string;
  @IsString()
  @IsNotEmpty()
  @MaxLength(40)
  model: string;
  @IsOptional()
  image: string;
}
