import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { DriverService } from './driver.service';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { Roles } from 'src/constanse/enums';
import { Request } from 'express';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import {
  DeliveryUser,
  FiledMachineDto,
  IModifyMachineDTO,
  ModifyKilometerDTO,
} from './dto/add_machine.dto';
import { IAddMAchineFile } from './interface/add_machine.interface';
import {
  IAcceptForm,
  IRequestRepair,
} from 'src/repair/interface/request_repair.interface';
import { DtoSendToAccept } from 'src/repairmanager/dto/action_req.dto';
import { IDeleteConsilderingDto } from 'src/repair/dto/repair.dto';
import { DtoFinalRequest } from 'src/repair/dto/request_repair.dto';

@Controller({ path: 'driver', version: '1' })
@UseGuards(RolesGuard)
@DRoles(Roles.DRIVER)
@UseGuards(AuthGuard)
export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  @Get('/machine/')
  async getAllMachin(@Req() req: Request) {
    return await this.driverService.getAllMachin(req.user);
  }

  @Get('/profile')
  async profile(@Req() req: Request) {
    return this.driverService.profile(req.user);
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
      driverId: [{ uid: user.sub }],
      fleetmanager: machinFileds.fleetmanager,
      kilometers: { kilometer: +machinFileds.kilometer },
    };
    return this.driverService.addMachine(data);
  }
  @Post('/machine/getone')
  async getMachinById(@Body('idm') idm: string) {
    return await this.driverService.getMachine(idm);
  }
  @Get('/repair/list')
  async getRepairItems() {
    return await this.driverService.getRepairItems();
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/repair/request')
  async requestRepair(@Body() body: IRequestRepair, @Req() req: Request) {
    const user: any = req.user;
    return await this.driverService.requestRepair(body, user.sub);
  }

  @Post('/repair/request/list')
  async getRequestReapir(@Body('mid') mid: string, @Req() req: Request) {
    const user: any = req.user;
    return await this.driverService.getRequestReapir(user.sub, mid);
  }

  @Post('/repaired/list')
  async archiveRepaird(@Body('mid') mid: string, @Req() req: Request) {
    const user: any = req.user;
    return await this.driverService.archiveRepaird(user.sub, mid);
  }

  @HttpCode(HttpStatus.CREATED)
  @Put('/delivery')
  async delivery(@Body() DeliveryDto: DeliveryUser, @Req() req: Request) {
    return await this.driverService.delivery(DeliveryDto, req.user);
  }

  @Put('/acceptsenddate')
  async sendATteToaccept(
    @Body() sendDataDto: DtoSendToAccept,
    @Req() req: Request,
  ) {
    return await this.driverService.dateTosendAccept(sendDataDto, req.user);
  }

  @Put('/request/checkup/action')
  async cheupReaderFleeterAction(@Body() item: IDeleteConsilderingDto) {
    return await this.driverService.cheupReaderFleeterAction(item);
  }

  @Put('/requst/final/action')
  async acceptRepairmanet(@Body() item: DtoFinalRequest, @Req() req: Request) {
    return await this.driverService.acceptRepairmanet(item, req.user);
  }

  @Put('/accept/form')
  async acceptform(@Body() item: IAcceptForm) {
    return await this.driverService.acceptform(item);
  }

  // @Get('/request/fee/:idr')
  // async fee(@Param('idr') idr: string) {
  //   return await this.driverService.fee(idr);
  // }

  @Put('/profile/modify/kilometer')
  async modifyKilometer(@Body() item: ModifyKilometerDTO) {
    return await this.driverService.modifyKilometer(item);
  }
  @Put('/profile/modify/machine')
  async modifyMachine(@Body() item: IModifyMachineDTO) {
    return await this.driverService.modifyMachine(item);
  }

  @Get('carwash/:idMachine')
  async allCarwash(@Param('idMachine') idMachine: string) {
    return this.driverService.carwash(idMachine);
  }
  @Get('chaingeoil/:idMachine')
  async chaingeoil(@Param('idMachine') idMachine: string) {
    return this.driverService.chaingeoil(idMachine);
  }
}
