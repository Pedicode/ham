import { IsNotEmpty, IsString } from 'class-validator';

export class RequestOilDTO {
  @IsString()
  @IsNotEmpty()
  idOil: string;
  @IsString()
  @IsNotEmpty()
  idOpt: string;
  @IsString()
  @IsNotEmpty()
  idService: string;
  @IsString()
  @IsNotEmpty()
  fee: string;
  @IsString()
  @IsNotEmpty()
  nameGoods: string;
}
export class ApproveOilDto {
  @IsString()
  @IsNotEmpty()
  idOil: string;
  @IsString()
  @IsNotEmpty()
  idOpt: string;
}
