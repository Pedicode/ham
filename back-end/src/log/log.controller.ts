// example.controller.ts
import { Controller, Post, Req } from '@nestjs/common';
import { Request } from 'express';
import { LogService } from './log.service';

@Controller('test')
export class LogController {
  constructor(private readonly logService: LogService) {}

  @Post()
  async createLog(@Req() req: Request) {
    const ip =
      req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'] || 'unknown';
    await this.logService.createLog({
      userId: 'user123',
      osType: userAgent,
      ip: ip.toString(),
      message: 'کاربر وارد شد',
    });

    return { status: 'logged' };
  }
}
