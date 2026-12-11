import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { CommonService } from './common.service';
import { Request, Response } from 'express';
import { AuthGuard } from 'src/auth/guard/auth.guard';

@Controller({ path: 'common', version: '1' })
export class CommonController {
  constructor(private readonly commonService: CommonService) {}

  @UseGuards(AuthGuard)
  @Get()
  async intial(@Req() req: Request) {
    return this.commonService.initial(req.user);
  }
  @UseGuards(AuthGuard)
  @Post()
  async permision(@Body('path') path: string, @Req() req: Request) {
    return this.commonService.permision(path, req.user);
  }

  @Post('logout')
  logout(@Res() res: Response) {
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: true,
      domain: 'hamfix.ir', // دقیقاً دامنه کوکی‌ها
      path: '/',
      sameSite: 'lax',
    });

    res.clearCookie('token', {
      httpOnly: true,
      secure: true,
      domain: 'hamfix.ir',
      path: '/',
      sameSite: 'lax',
    });

    return res.status(200).json({ result: 'logged out' });
  }
}
