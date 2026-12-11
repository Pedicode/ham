import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { SearchService } from './search.service';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { Roles } from 'src/constanse/enums';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { GetUsenameDTO } from './dto/get_username.dto';

@Controller({ path: 'search', version: '1' })
@UseGuards(RolesGuard)
@DRoles(
  Roles.DRIVER,
  Roles.FLEETMANAGER,
  Roles.THECHNECIAN,
  Roles.REPAIRMANAGER,
  Roles.ADMIN,
  Roles.EMPLOYMENT,
  Roles.EMPLYOE,
)
@UseGuards(AuthGuard)
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Post('/uid')
  async searchByUid(@Body() body: GetUsenameDTO) {
    return this.searchService.getUsername(body);
  }
  @Get('/pelack/:pelacksys')
  async pelacl(@Param('pelacksys') pelacksys: string) {
    return this.searchService.checkPelack(pelacksys);
  }
}
