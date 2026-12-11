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
  Query,
  Req,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { RepairmanagerService } from './repairmanager.service';
import { Request } from 'express';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { Activiation, Roles } from 'src/constanse/enums';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { DtoSendToAccept, IActionStatus } from './dto/action_req.dto';
import { IStatusTech } from './dto/tech.status.dto';
import { AsingTechRequestDto } from './dto/asing_tech_req.dto';
import {
  ConsideringDto,
  DtoDeleteImageInitialRequest,
  IDeleteConsilderingDto,
  MediaDto,
} from 'src/repair/dto/repair.dto';
import {
  CreateChekListDto,
  IAcceptFormDto,
  ModifyAcceprDto,
} from './dto/accept_form.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { BufferedFile } from 'src/fileUpload/file.model';

import {
  IRequestByRepairMang,
  IRequestRepair,
} from 'src/repair/interface/request_repair.interface';
import { ApproveOilDto, RequestOilDTO } from './dto/oil.dto';
import { LocalFileService } from 'src/fileUpload/local-file.service';
import { Prop } from '@nestjs/mongoose';

@Controller({ path: 'repairmanager', version: '1' })
@UseGuards(RolesGuard)
@DRoles(Roles.REPAIRMANAGER)
@UseGuards(AuthGuard)
export class RepairmanagerController {
  constructor(
    private readonly repairmanagerService: RepairmanagerService,
    private readonly fileService: LocalFileService,
  ) {}

  @Get('/request')
  async getAllRequest(@Req() req: Request) {
    return await this.repairmanagerService.getRequestRepair(req.user);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Get('/archive')
  async archive(@Req() req: Request) {
    return await this.repairmanagerService.archive(req.user);
  }
  @Get('/request/considering')
  async getRequestConsidering(@Req() req: Request) {
    return await this.repairmanagerService.getRequestConsidering(req.user);
  }
  @Get('/request/considering/:idr')
  async getRequestConsideringById(@Param('idr') idr: string) {
    return await this.repairmanagerService.getRequestConsideringById(idr);
  }
  @Get('/request/delivery')
  async getRequestDelivery(@Req() req: Request) {
    return await this.repairmanagerService.getRequestDelivery(req.user);
  }
  @Get('/request/accepttorepairing')
  async getRequestAccceptedToRepairing(@Req() req: Request) {
    return await this.repairmanagerService.getRequestAccceptedToRepairing(
      req.user,
    );
  }
  @Get('/request/finishedrepairing')
  async getRequestFinishedRepairing(@Req() req: Request) {
    return await this.repairmanagerService.getRequestFinishedRepairing(
      req.user,
    );
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Get('/request/repairing')
  async getRequestRepair(@Req() req: Request) {
    return await this.repairmanagerService.getRequestRepairing(req.user);
  }
  @Get('/request/waitingtoaccept')
  async getRequestWatingToAcccep(@Req() req: Request) {
    return await this.repairmanagerService.getRequestWatingToAcccep(req.user);
  }
  @Get('/request/watingsendmachin')
  async getSendToReaper(@Req() req: Request) {
    return await this.repairmanagerService.getSendToReaper(req.user);
  }

  @Put('requst/action')
  async actionRequest(@Body() actionDto: IActionStatus, @Req() req: Request) {
    return await this.repairmanagerService.actionStatusReq(actionDto, req.user);
  }

  @Put('/requst/acceptmachine')
  async sendToRepairManager(
    @Body() item: DtoSendToAccept,
    @Req() req: Request,
  ) {
    return await this.repairmanagerService.dateAcceptMachine(item, req.user);
  }
  @Put('/technecian/status')
  async updateStatusTechnecian(@Body() item: IStatusTech, @Req() req: Request) {
    return await this.repairmanagerService.updateStatusTechnecian(
      item,
      req.user,
    );
  }

  @Get('/technecian/:status')
  async getAllTechToReg(
    @Param('status') status: Activiation,
    @Req() req: Request,
  ) {
    return await this.repairmanagerService.getAllTechToReg(status, req.user);
  }

  @Put('/technecian/asign')
  async assignTechToReq(@Body() item: AsingTechRequestDto) {
    return await this.repairmanagerService.asingnTechniacl(item);
  }
  @Put('/technecian/asign/delete')
  async removeAsingnTechniacl(@Body() item: AsingTechRequestDto) {
    return await this.repairmanagerService.removeAsingnTechniacl(item);
  }
  @Get('/checkup/reader/:idrequest')
  async cheupReader(@Param('idrequest') idrequest: string) {
    return await this.repairmanagerService.cheupReader(idrequest);
  }
  @Put('/checkup/image/delete')
  async deleteImageChecup(@Body() deleteItem: DtoDeleteImageInitialRequest) {
    return await this.repairmanagerService.deleteImageChecup(deleteItem);
  }

  @DRoles(Roles.THECHNECIAN, Roles.REPAIRMANAGER)
  @Put('/checkup/update')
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
    return await this.repairmanagerService.updateInitailRequest(newData);
  }

  @DRoles(Roles.THECHNECIAN, Roles.REPAIRMANAGER)
  @Put('/checkup/delete')
  async deleteInitailRequest(@Body() considerDto: IDeleteConsilderingDto) {
    return await this.repairmanagerService.deleteInitailRequest(considerDto);
  }

  @Get('/dasboardsatistic')
  async getAllCheckupReader(@Req() req: Request) {
    return await this.repairmanagerService.getTotalAmar(req.user);
  }
  @Get('/isrepaird')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async istsRepaired(@Req() req: Request) {
    return await this.repairmanagerService.istsRepaired(req.user);
  }

  @Get('/repairing/:idrequest')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async repairing(@Param('idrequest') idrequest: string) {
    return await this.repairmanagerService.repairing(idrequest);
  }
  @Put('/delivering')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async delivering(
    @Body() data: { idr: string; status: string },
    @Req() req: Request,
  ) {
    return await this.repairmanagerService.delivering(data, req.user);
  }

  @Get('/customers')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async customersList(@Req() req: Request) {
    return await this.repairmanagerService.customersList(req.user);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Post('/accept/form/add')
  async addAcceptFormPure(
    @Body() acceptFormPure: CreateChekListDto,
    @Req() req: Request,
  ) {
    return await this.repairmanagerService.addAcceptFormPure(
      acceptFormPure,
      req.user,
    );
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Post('/accept/form/machine/add')
  async addMachinType(@Body() item: { name: string }, @Req() req: Request) {
    return await this.repairmanagerService.addMachinType(item, req.user);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Get('/accept/form')
  async getAllChekListForm(@Req() req: Request) {
    return await this.repairmanagerService.getAllAcceptFormItems(req.user);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Get('/accept/form/machine')
  async getMachineType(@Req() req: Request) {
    return await this.repairmanagerService.getMachineType(req.user);
  }

  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FilesInterceptor('medias'))
  @Post('request/accept/add')
  async addEquepment(
    @UploadedFiles() medias: BufferedFile[],
    @Body() body: IAcceptFormDto,
    @Req() req: Request,
  ) {
    const media: MediaDto[] = [];
    const mediaMetadata = JSON.parse(body.metamedia || '[]');
    const result = JSON.parse(body.metaresult || '[]');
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
    const data = {
      result: result.map(({ id, ...rest }) => rest),
      media,
    };
    console.log('repairmnagaer', data);
    return this.repairmanagerService.createAccept(
      data,
      req.user,
      body.idr,
      body.ida,
    );
  }

  @Get('/request/accept/:idr')
  async getAcceptRequest(@Param('idr') idr: string) {
    return await this.repairmanagerService.getAcceptRequest(idr);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Get('/visit')
  async visitForm(@Req() req: Request) {
    return await this.repairmanagerService.getAllVisitFormItems(req.user);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Post('/visit/add')
  async addVisitForm(
    @Body() acceptFormPure: CreateChekListDto,
    @Req() req: Request,
  ) {
    return await this.repairmanagerService.addVisitForm(
      acceptFormPure,
      req.user,
    );
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/repair/request')
  async requestRepair(@Body() body: IRequestByRepairMang, @Req() req: Request) {
    const user: any = req.user;
    return await this.repairmanagerService.requestRepair(body, user.sub);
  }
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Get('changeoil')
  async getAllChangeingOilTech(@Req() req: Request) {
    return this.repairmanagerService.getAllChangeOil(req.user);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Get('changeoil/approve')
  async getAllChangeOilNeedAprove(@Req() req: Request) {
    return this.repairmanagerService.getAllChangeOilNeedAprove(req.user);
  }
  @Put('changeoil/approve/modify')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async modifyOil(@Body() data: RequestOilDTO) {
    return this.repairmanagerService.modifyChangeOil(data);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Put('changeoil/approve')
  async approveOil(@Body() data: ApproveOilDto) {
    return this.repairmanagerService.approveOil(data);
  }
  @Get('carwash/:type')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async allCarwash(@Param('type') type: Activiation, @Req() req: Request) {
    return this.repairmanagerService.allCarwash(type, req.user);
  }

  @Get('/request/machin/:idmachin')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async getDetailMachin(@Param('idmachin') idmachin: string) {
    return await this.repairmanagerService.getRequestDetails(idmachin);
  }

  @Get('/customer/satistific/:idFleet')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async getCutomerAmar(@Param('idFleet') idFleet: string, @Req() req: Request) {
    return await this.repairmanagerService.getCutomerAmar(idFleet, req.user);
  }
  @Get('/customer/machine/:idFleet')
  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  async getRepairingAmarCustomer(
    @Param('idFleet') idFleet: string,
    @Req() req: Request,
  ) {
    return await this.repairmanagerService.getRepairingAmarCustomer(
      idFleet,
      req.user,
    );
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Post('/accept/modify')
  async modifyAcceptFormPure(@Body() acceptFormPure: any, @Req() req: Request) {
    return await this.repairmanagerService.modifyAcceptForm(
      acceptFormPure,
      req.user,
    );
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Post('/visit/modify')
  async modifyVisitFrmForm(@Body() acceptFormPure: any) {
    return await this.repairmanagerService.modifyVisitFrmForm(acceptFormPure);
  }

  @DRoles(Roles.EMPLOYMENT, Roles.REPAIRMANAGER)
  @Get('/carwash/list/:pelack')
  async getCarwashlisthByPlack(@Param('pelack') pelack: string) {
    return await this.repairmanagerService.getCarwashlisthByPlack(pelack);
  }
}
