import { Injectable } from '@nestjs/common';
import { IAllarm } from './interface/add.interface';
import { Allarm } from 'src/schemas/alarm/alarm.schema';
import { Model, Types } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Type } from 'class-transformer';

@Injectable()
export class AllarmService {
  constructor(
    @InjectModel(Allarm.name) private readonly allramModle: Model<Allarm>,
  ) {}

  async addAllarm(items: IAllarm) {
    const result = await this.allramModle.create(items);
    return items;
  }

  async getAllarm(user: any) {
    const result = await this.allramModle
      .find({
        uid: new Types.ObjectId(user.sub),
      })
      .sort({ createdAt: -1 })
      .exec();

    return result;
  }
}
