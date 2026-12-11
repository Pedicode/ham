import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateLCSolveProblemDto {
  @IsString()
  @IsOptional()
  @MaxLength(150)
  typeproblem: string;

  @IsString()
  @IsOptional()
  _id: string;

  @IsString()
  @IsOptional()
  action: string;

  @IsOptional()
  reasonProblem: string[];

  @IsOptional()
  waysProblem: string[];
}
