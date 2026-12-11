import { Controller, Get } from '@nestjs/common';
import { ScheduletaskService } from './scheduletask.service';

@Controller({ path: 'scheduletask', version: '1' })
export class ScheduletaskController {
  constructor(private readonly scheduletaskService: ScheduletaskService) {}

  @Get('check/oil')
  async createScheduleTask() {
    return await this.scheduletaskService.oil();
  }
}
