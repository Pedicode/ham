import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import mongoose from 'mongoose';
import { Roles, UserState } from 'src/constanse/enums';

export class CreateAllUserDto {
  uid: mongoose.Schema.Types.ObjectId;
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsOptional()
  workshop: string;
  @IsOptional()
  imageprofile: string;
  @IsOptional()
  logo: string;
  @IsOptional()
  centrUsername: string;
  @IsOptional()
  filed: string;
  @IsOptional()
  description: string;
}

export class UserCreateDto extends CreateAllUserDto {
  @IsNotEmpty()
  @MaxLength(30)
  username: string;
  @IsNotEmpty()
  @MaxLength(20)
  @MinLength(8)
  password: string;
  @IsNotEmpty()
  @MaxLength(11)
  @MinLength(11)
  @IsString()
  mobile: string;
  @IsEnum(Roles)
  role: Roles;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  name_job: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  centrUsername: string;

  @IsOptional()
  @IsString()
  creatorId: string;
  @IsOptional()
  @IsString()
  state: UserState;
}
export class UserUpdateProfileDto {
  @IsOptional()
  @MaxLength(11)
  @MinLength(11)
  @IsString()
  mobile: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  workshop: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  centrUsername: string;

  @IsOptional()
  @IsString()
  image: string;

  @IsOptional()
  @IsString()
  lastimage: string;
  @IsOptional()
  @IsString()
  username: string;

  @IsOptional()
  @IsString()
  role: string;
}

export class UsernameUpdateProfileDto {
  @MaxLength(30)
  @MinLength(3)
  @IsString()
  username: string;

  @IsOptional()
  @IsString()
  image: string;
}
export class UsernameUpdateProfileDtoDriver {
  @MaxLength(30)
  @MinLength(3)
  @IsString()
  @IsOptional()
  username: string;
  @IsString()
  id: string;
  @IsOptional()
  @IsString()
  name: string;
  @IsString()
  @IsOptional()
  mobile: string;
  @IsOptional()
  @IsString()
  image: string;
}
export class ChangePAsswordDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  previouPassword: string;
  @MaxLength(20)
  @IsNotEmpty()
  @IsString()
  password: string;
}

export class IUserAccessUserDTO {
  @IsString()
  @MaxLength(30)
  name: string;
  @MaxLength(11)
  @MinLength(11)
  @IsString()
  mobile: string;
}
