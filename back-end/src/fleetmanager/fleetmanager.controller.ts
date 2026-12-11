import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { FleetmanagerService } from './fleetmanager.service';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { Activiation, Roles } from 'src/constanse/enums';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { Request } from 'express';
import { DtoUpdateRequestState } from './dto/update_status_request.dto';
import {
  DtoFinalRequest,
  DtoSendToRepair,
  RequestRepairUPdateDto,
} from 'src/repair/dto/request_repair.dto';
import { IDeleteConsilderingDto } from 'src/repair/dto/repair.dto';

@Controller({ path: 'fleetmanager', version: '1' })
@UseGuards(RolesGuard)
@DRoles(Roles.FLEETMANAGER)
@UseGuards(AuthGuard)
export class FleetmanagerController {
  constructor(private readonly fleetmanagerService: FleetmanagerService) {}

  @Get('/drivers')
  async getAllDrivers(@Req() req: Request) {
    return await this.fleetmanagerService.getAllDerivers(req.user);
  }
  @Get('/machines')
  async getAllMachines(@Req() req: Request) {
    return await this.fleetmanagerService.getAllMachines(req.user);
  }
  @Get('/request')
  async getAllRequest(@Req() req: Request) {
    return await this.fleetmanagerService.getRequestRepair(req.user);
  }

  @Get('/request/sendtorepair')
  async getRequestSendToRepair(@Req() req: Request) {
    return await this.fleetmanagerService.getRequestSendToRepair(req.user);
  }
  @Get('/request/getworkshopplace')
  async getMachinGetInPlace(@Req() req: Request) {
    return await this.fleetmanagerService.getMachinGetInPlace(req.user);
  }
  @Get('/request/waitingsendcar')
  async getRequestWatingSendToRepair(@Req() req: Request) {
    return await this.fleetmanagerService.getRequestWatingSendToRepair(
      req.user,
    );
  }

  @Get('/request/waiting')
  async getRequestWaiting(@Req() req: Request) {
    return await this.fleetmanagerService.getRequestWaiting(req.user);
  }

  @Get('/satistifict')
  async getStatusCounts(@Req() req: Request) {
    return await this.fleetmanagerService.getStatusCounts(req.user);
  }
  @Put('/requst/status')
  async updateStatusRequest(@Body() item: DtoUpdateRequestState) {
    return await this.fleetmanagerService.statusAction(item);
  }

  @Put('/requst/item/add')
  async updateAddItemRequest(@Body() item: RequestRepairUPdateDto) {
    return await this.fleetmanagerService.updateAddItemRequest(item);
  }
  @Put('/requst/sendtorepairmanager')
  async sendToRepairManager(
    @Body() item: DtoSendToRepair,
    @Req() req: Request,
  ) {
    return await this.fleetmanagerService.sendToRepairManager(item, req.user);
  }
  @Put('/requst/repair/final/action')
  async acceptRepairmanet(@Body() item: DtoFinalRequest, @Req() req: Request) {
    return await this.fleetmanagerService.acceptRepairmanet(item, req.user);
  }

  @Get('/request/checkup/accept/:id')
  async cheupReaderFleeter(@Param('id') id: string) {
    return await this.fleetmanagerService.cheupReaderFleeter(id);
  }

  @Put('/request/checkup/action')
  async cheupReaderFleeterAction(@Body() item: IDeleteConsilderingDto) {
    return await this.fleetmanagerService.cheupReaderFleeterAction(item);
  }

  @Get('/units')
  async getUnits(@Req() req: Request) {
    return await this.fleetmanagerService.getUnits(req.user);
  }

  @Get('/request/repairing')
  async repairing(@Req() req: Request) {
    return await this.fleetmanagerService.getRequestRepairing(req.user);
  }

  @Get('/request/repaired')
  async repared(@Req() req: Request) {
    return await this.fleetmanagerService.getAllrepared(req.user);
  }

  @Get('/request/:idrequest')
  async showOneRequest(@Param('idrequest') idrequest: string) {
    return await this.fleetmanagerService.getOneRequest(idrequest);
  }
  @Get('/gas/:machinId')
  async getGasMachineUnic(@Param('machinId') machinId: string) {
    return await this.fleetmanagerService.getGasMachineUnic(machinId);
  }
  @Get('/gas')
  async getAllGasMachineList(@Req() req: Request) {
    return await this.fleetmanagerService.getAllGaslist(req.user);
  }

  @Get('/repairing/deliveringfleet')
  async deliveryfleet(@Req() req: Request) {
    return await this.fleetmanagerService.getRequestDelivery(req.user);
  }
  @Get('/repairing/deliveredfleet')
  async deliveredfleet(@Req() req: Request) {
    return await this.fleetmanagerService.getRequestDelived(req.user);
  }
  @Get('/driver/machine/:idderiver')
  async getAllMachinDriver(@Param('idderiver') idderiver: string) {
    return await this.fleetmanagerService.getAllMachinDriver(idderiver);
  }
  @Put('/driver/machine')
  async statusChangeDriver(
    @Body() item: { idma: string; iddriver: string; status: Activiation },
  ) {
    return await this.fleetmanagerService.getstatusDriver(item);
  }
  @Get('/machin/count')
  async getAmarMachin(@Req() req: Request) {
    return await this.fleetmanagerService.getAmarMachin(req.user);
  }

  @Get('/units/:idf')
  async getAllUnitMachine(@Param('idf') idf: string, @Req() req: Request) {
    return await this.fleetmanagerService.getUnitMachines(idf, req.user);
  }

  @Get('/machine/report')
  async getAllreports(@Req() req: Request) {
    return await this.fleetmanagerService.getAllReport(req.user);
  }
  @Get('/amar/repair')
  async amarReport(@Req() req: Request) {
    return await this.fleetmanagerService.amarReport(req.user);
  }
}
