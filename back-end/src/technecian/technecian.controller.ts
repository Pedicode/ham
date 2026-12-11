import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Req,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { TechnecianService } from './technecian.service';
import { Request } from 'express';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { Roles } from 'src/constanse/enums';
import { AuthGuard } from 'src/auth/guard/auth.guard';

import { FilesInterceptor } from '@nestjs/platform-express';
import { BufferedFile } from 'src/fileUpload/file.model';
import {
  ConsideringDto,
  DtoFinishedInitialRequestTech,
  FinishedRepairingItemTechDto,
  MediaDto,
} from 'src/repair/dto/repair.dto';
import { CreateCarWashDto } from './dto/carwash.dto';
import { IUpadateCarwash } from './interface/carwash.i';
import { IChangeOil } from './interface/change_oil';
import { CreateChangeOilDto } from 'src/admin/dto/add_service';
import { LocalFileService } from 'src/fileUpload/local-file.service';

@Controller({ path: 'technecian', version: '1' })
@UseGuards(RolesGuard)
@DRoles(Roles.THECHNECIAN)
@UseGuards(AuthGuard)
export class TechnecianController {
  constructor(
    private readonly technecianService: TechnecianService,
    private readonly fileService: LocalFileService,
  ) {}

  @Get('/workshop/list')
  async getAllWorkshop(@Req() req: Request) {
    return await this.technecianService.showListWorkshop(req.user);
  }

  @Put('/workshop/add')
  async addWorkshop(@Body('idw') idw: string, @Req() req: Request) {
    return await this.technecianService.addWorkshop(idw, req.user);
  }
  @Get('/checkup')
  async checkup(@Body('idw') idw: string, @Req() req: Request) {
    return await this.technecianService.checkup(req.user);
  }
  @Get('/repairing/:idr')
  async getOneRepairing(@Param('idr') idr: string, @Req() req: Request) {
    return await this.technecianService.getOneRepairing(idr, req.user);
  }
  @Get('/repairing')
  async repairing(@Req() req: Request) {
    return await this.technecianService.repairing(req.user);
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/checkup/initial')
  // @Throttle({ short: { limit: 10, ttl: 10000 } })
  @UseInterceptors(FilesInterceptor('medias'))
  async addInitailRequest(
    @Body() considerDto: ConsideringDto,
    @UploadedFiles()
    medias: BufferedFile[], // No validation for optional files
    @Req() req: Request,
  ) {
    let newData = { ...considerDto, medias: [] };
    let media: any[] = [];
    if (medias.length > 0) {
      for (let index = 0; index < medias.length; index++) {
        let uploaded_image = await this.fileService.upload(
          medias[index],
          'repairmedias',
        );
        const newmedia: MediaDto = {
          path: uploaded_image.url,
          type: 'image',
        };
        media.push(newmedia);
      }
    }

    newData.media = media;
    return await this.technecianService.addInitailRequest(newData, req.user);
  }

  @Put('/checkup/initial/finished')
  async finishedInitialRequest(
    @Body() item: DtoFinishedInitialRequestTech,
    @Req() req: Request,
  ) {
    return await this.technecianService.finishInitialRequest(item, req.user);
  }
  @Get('/cartable/amar')
  async getCartableAmar(@Req() req: Request) {
    return await this.technecianService.getCartableAmar(req.user);
  }

  @Put('request/item/finished')
  async finishedReapringItem(
    @Body() finishedDto: FinishedRepairingItemTechDto,
    @Req() req: Request,
  ) {
    return await this.technecianService.finishRepairingItem(
      finishedDto,
      req.user,
    );
  }

  @Get('/repaired')
  async repaired(@Req() req: Request) {
    return await this.technecianService.repaired(req.user);
  }

  @Get('/repaired/:idr')
  async getOneRepaired(@Param('idr') idr: string, @Req() req: Request) {
    return await this.technecianService.getOneRepaired(idr, req.user);
  }

  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FilesInterceptor('medias'))
  @Post('carwash/add')
  async addRepairment(
    @UploadedFiles() medias: BufferedFile[],
    @Body() body: CreateCarWashDto,
    @Req() req: Request,
  ) {
    const bodyMedia = body.media || [];
    const media: MediaDto[] = [];
    const mediaMetadata = JSON.parse(body.metamedia || '[]');
    if (medias.length > 0) {
      // Ensure bodyMedia and medias lengths match
      if (mediaMetadata.length !== medias.length) {
        throw new BadRequestException(
          'Mismatch between media files and descriptions.',
        );
      }
      // Use Promise.all for parallel processing
      const uploadedMedia = await Promise.all(
        medias.map(async (file, index) => {
          const uploaded_image = await this.fileService.upload(file, 'carwash');
          return {
            path: uploaded_image.url,
            type: 'image',
            description: mediaMetadata[index]?.description || '', // Safeguard description
          };
        }),
      );
      media.push(...uploadedMedia);
    }
    body.media = media;
    return this.technecianService.addRepairItem(body, req.user);
  }
  @HttpCode(HttpStatus.CREATED)
  @Post('changeoil/add')
  async addChangeOil(@Body() body: IChangeOil, @Req() req: Request) {
    return this.technecianService.addChangeOil(body, req.user);
  }

  @Get('carwash/type/:type')
  async getOneOperationWithDoingStatus(
    @Param('type') type: string,
    @Req() req: Request,
  ) {
    return this.technecianService.getOneOperationWithDoingStatus(
      type,
      req.user,
    );
  }

  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FilesInterceptor('medias'))
  @Post('carwash/finished')
  async UapdateCarWash(
    @UploadedFiles() medias: BufferedFile[],
    @Body() body: IUpadateCarwash,
    @Req() req: Request,
  ) {
    const bodyMedia = body.media || [];
    const media: MediaDto[] = [];
    const mediaMetadata = JSON.parse(body.metamedia || '[]');
    if (medias.length > 0) {
      // Ensure bodyMedia and medias lengths match
      if (mediaMetadata.length !== medias.length) {
        throw new BadRequestException(
          'Mismatch between media files and descriptions.',
        );
      }
      // Use Promise.all for parallel processing
      const uploadedMedia = await Promise.all(
        medias.map(async (file, index) => {
          const uploaded_image = await this.fileService.upload(file, 'carwash');
          return {
            path: uploaded_image.url,
            type: 'image',
            description: mediaMetadata[index]?.description || '', // Safeguard description
          };
        }),
      );
      media.push(...uploadedMedia);
    }
    body.media = media;
    return this.technecianService.UapdateCarWash(body);
  }

  @Get('carwash/alltype/:type')
  async getAllOperationWithDoingStatus(
    @Param('type') type: string,
    @Req() req: Request,
  ) {
    return this.technecianService.getAllOperationWithDoingStatus(
      type,
      req.user,
    );
  }
  @HttpCode(HttpStatus.CREATED)
  @Post('changeoil/add')
  async addChaingOil(@Body() data: CreateChangeOilDto, @Req() req: Request) {
    return this.technecianService.addChangeOil(data, req.user);
  }

  @Get('changeoil')
  async getAllChangeingOilTech(@Req() req: Request) {
    return this.technecianService.getAllChangeOilStatus(req.user);
  }
}
