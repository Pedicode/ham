// log.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';
import { Log } from 'src/schemas/system/log.schema';

@Injectable()
export class LogService {
  constructor(@InjectModel(Log.name) private logModel: Model<Log>) {}

  async createLog(data: {
    userId: string;
    osType: string;
    ip: string;
    message: string;
  }) {
    return this.logModel.create(data);
  }
}
