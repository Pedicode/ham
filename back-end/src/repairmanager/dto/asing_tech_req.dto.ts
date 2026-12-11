import { IsString } from 'class-validator';

export class AsingTechRequestDto {
  @IsString()
  idFiled: string;

  @IsString()
  uidTechnician: string;

  @IsString()
  requestId: string;
}
