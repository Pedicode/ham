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
import { RepairService } from './repair.service';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { Roles } from 'src/constanse/enums';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { NotificationService } from 'src/notification/notification.service';
import {
  CreateEquepmentDto,
  CreateRepairRequestDto,
} from './dto/request_repair.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { BufferedFile } from 'src/fileUpload/file.model';

import { MediaDto } from './dto/repair.dto';
import { FiledMachineDto } from 'src/driver/dto/add_machine.dto';
import { Request } from 'express';
import { IAddMAchineFile } from 'src/driver/interface/add_machine.interface';
import { IRequestRepair } from './interface/request_repair.interface';
import { LocalFileService } from 'src/fileUpload/local-file.service';

@Controller({ path: 'repair', version: '1' })
@UseGuards(RolesGuard)
@DRoles(
  Roles.FLEETMANAGER,
  Roles.ADMIN,
  Roles.FLEETMANAGER,
  Roles.REPAIRMANAGER,
  Roles.THECHNECIAN,
  Roles.DRIVER,
  Roles.EMPLOYMENT,
)
@UseGuards(AuthGuard)
export class RepairController {
  constructor(
    private readonly repairServices: RepairService,
    private readonly notificationsService: NotificationService,
    private readonly fileService: LocalFileService,
  ) {}

  @Get('/request/list')
  async getRepairItems() {
    return await this.repairServices.getRepairItems();
  }

  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FilesInterceptor('medias'))
  @Post('repairment/add')
  async addRepairment(
    @UploadedFiles() medias: BufferedFile[],
    @Body() body: CreateRepairRequestDto,
  ) {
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
          const uploaded_image = await this.fileService.upload(
            file,
            'repairmedias',
          );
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
    return this.repairServices.addRepairItem(body);
  }

  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FilesInterceptor('medias'))
  @Put('repairment/update')
  async updateRepairment(
    @UploadedFiles() medias: BufferedFile[],
    @Body() updateData: any,
  ) {
    const updateFields: any = {};

    // Only update fields that were passed in the request body
    if (updateData.title)
      updateFields['requestRepairList.$[outer].repairment.$[elem].title'] =
        updateData.title;
    if (updateData.description)
      updateFields[
        'requestRepairList.$[outer].repairment.$[elem].description'
      ] = updateData.description;
    if (updateData.feeRepairman)
      updateFields[
        'requestRepairList.$[outer].repairment.$[elem].feeRepairman'
      ] = updateData.feeRepairman;
    if (updateData.finalfee)
      updateFields['requestRepairList.$[outer].repairment.$[elem].finalfee'] =
        updateData.finalfee;
    if (updateData.startAt)
      updateFields['requestRepairList.$[outer].repairment.$[elem].startAt'] =
        updateData.startAt;
    if (updateData.endAt)
      updateFields['requestRepairList.$[outer].repairment.$[elem].endAt'] =
        updateData.endAt;

    const items = {
      idr: updateData.idr.toString().trim(),
      idrequestItem: updateData.idrequestItem.toString().trim(),
      idReparment: updateData.idReparment.toString().trim(),
    };

    const bodyMedia = updateData.media || [];
    const media: MediaDto[] = [];
    const mediaMetadata = JSON.parse(updateData.metamedia || '[]');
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
          const uploaded_image = await this.fileService.upload(
            file,
            'repairmedias',
          );
          return {
            path: uploaded_image.url,
            type: 'image',
            description: mediaMetadata[index]?.description || '', // Safeguard description
          };
        }),
      );
      media.push(...uploadedMedia);
    }

    return this.repairServices.updateRepairItem(items, updateFields, media);
  }

  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FilesInterceptor('medias'))
  @Post('equepment/add')
  async addEquepment(
    @UploadedFiles() medias: BufferedFile[],
    @Body() body: CreateEquepmentDto,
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
          const uploaded_image = await this.fileService.upload(
            file,
            'repairmedias',
          );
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
    return this.repairServices.addEquepment(body);
  }

  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FilesInterceptor('medias'))
  @Put('equepment/update')
  async updateEquempment(
    @UploadedFiles() medias: BufferedFile[],
    @Body() updateData: any,
  ) {
    const updateFields: any = {};
    // Only update fields that were passed in the request body
    if (updateData.name)
      updateFields['requestRepairList.$[outer].equepmentList.$[elem].name'] =
        updateData.name;
    if (updateData.description)
      updateFields[
        'requestRepairList.$[outer].equepmentList.$[elem].description'
      ] = updateData.description;
    if (updateData.orginalfee)
      updateFields[
        'requestRepairList.$[outer].equepmentList.$[elem].orginalfee'
      ] = updateData.orginalfee;
    if (updateData.finalfee)
      updateFields[
        'requestRepairList.$[outer].equepmentList.$[elem].finalfee'
      ] = updateData.finalfee;
    if (updateData.type)
      updateFields['requestRepairList.$[outer].equepmentList.$[elem].type'] =
        updateData.type;

    const items = {
      idr: updateData.idr.toString().trim(),
      idrequestItem: updateData.idrequestItem.toString().trim(),
      idReparment: updateData.idReparment.toString().trim(),
    };

    const media: MediaDto[] = [];
    const mediaMetadata = JSON.parse(updateData.metamedia || '[]');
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
          const uploaded_image = await this.fileService.upload(
            file,
            'repairmedias',
          );
          return {
            path: uploaded_image.url,
            type: 'image',
            description: mediaMetadata[index]?.description || '', // Safeguard description
          };
        }),
      );
      media.push(...uploadedMedia);
    }

    return this.repairServices.updateEquempment(items, updateFields, media);
  }
  @Put('media/action')
  async mediaAction(@Body() mediAction: any) {
    return await this.repairServices.actionImage(mediAction);
  }

  @Get('/learning/lCKeep')
  async lCKeep() {
    return await this.repairServices.lCKeep();
  }

  @Get('/learning/lCSolve')
  async lCSolve() {
    return await this.repairServices.lCSolve();
  }

  @Post('/machine/add')
  async addMachine(@Body() machinFileds: FiledMachineDto, @Req() req: Request) {
    const user: any = req.user;

    const data: IAddMAchineFile = {
      description: machinFileds.description,
      machineID: machinFileds.machineID,
      uidCreate: user.sub, // get user id from token
      owner: machinFileds.owner,
      pelack: machinFileds.pelack,
      driverId: machinFileds.driverId,
      fleetmanager: machinFileds.fleetmanager,
      kilometers: { kilometer: +machinFileds.kilometer },
    };
    return this.repairServices.addMachineByOther(data);
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/accept/register/request')
  async requestRepair(@Body() body: IRequestRepair, @Req() req: Request) {
    const user: any = req.user;
    return await this.repairServices.registerRequestRepair(body, user.sub);
  }

  @Get('/machin/:idmachin')
  async getDetailMachin(@Param('idmachin') idmachin: string) {
    return await this.repairServices.getDetailMachin(idmachin);
  }
  @Get('/allert/:idmachin')
  async getAllertChaing(@Param('idmachin') idmachin: string) {
    return await this.repairServices.getAllertChaing(idmachin);
  }
}
