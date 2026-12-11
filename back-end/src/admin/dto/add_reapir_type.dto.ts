import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

class SubType {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
  @IsString()
  @MaxLength(100)
  description: string;
}

export class AddRepairTypeDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  name: string;

  @IsOptional()
  subType: SubType[];

  @IsString()
  @IsOptional()
  action: string;

  @IsString()
  @IsOptional()
  _id: string;
}
