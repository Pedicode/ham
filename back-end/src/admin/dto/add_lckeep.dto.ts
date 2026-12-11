import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateLCKeepDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  typeService: string;
  @IsString()
  @IsOptional()
  _id: string;
  @IsString()
  @IsOptional()
  action: string;

  @IsOptional()
  howDoneService: string[];
}
