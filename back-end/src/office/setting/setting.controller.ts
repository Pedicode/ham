import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { SettingService } from './setting.service';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { Request } from 'express';

@Controller({ path: 'setting', version: '1' })
@UseGuards(RolesGuard)
@UseGuards(AuthGuard)
export class SettingController {
  constructor(private readonly settingService: SettingService) {}

  @Post('/form')
  async addSettingForm(@Body() body: any, @Req() req: Request) {
    if (!body.wid || !body.formname || !body.uid)
      throw new BadRequestException('پر کردن تمامی فیلد ها الزامی است');
    return await this.settingService.addSettingForm(body, req.user);
  }

  @Get('/form')
  async getSettingForm(@Req() req: Request) {
    return await this.settingService.getSettingForm(req.user);
  }
}
