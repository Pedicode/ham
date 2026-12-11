import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AllarmService } from './allarm.service';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { Roles } from 'src/constanse/enums';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { CreateAllarmDto } from './dto/create-allarm.dto';

@Controller({ path: 'alarm', version: '1' })
@UseGuards(RolesGuard)
@DRoles(
  Roles.DRIVER,
  Roles.FLEETMANAGER,
  Roles.THECHNECIAN,
  Roles.REPAIRMANAGER,
  Roles.EMPLYOE,
  Roles.ADMINISTRATIVE,
)
@UseGuards(AuthGuard)
export class AllarmController {
  constructor(private readonly allarmService: AllarmService) {}

  @Post()
  async addAllarm(@Body() createDto: CreateAllarmDto, @Req() req) {
    const user: any = req.user;
    createDto.uid = user.sub;
    return await this.allarmService.addAllarm(createDto);
  }
  @Get()
  async getAllarm(@Req() req) {
    return await this.allarmService.getAllarm(req.user);
  }
}
