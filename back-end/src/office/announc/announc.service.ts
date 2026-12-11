import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Announce } from 'src/schemas/office/anounced.schema';
import { WorkShop } from 'src/schemas/office/workshop.shamema';
import { Employe } from 'src/schemas/users/employe.schema';
import { User } from 'src/schemas/users/users.schema';

@Injectable()
export class AnnouncService {
  constructor(
    @InjectModel(Employe.name)
    private readonly employeModel: Model<Employe>,
    @InjectModel(Announce.name)
    private readonly taskModel: Model<Announce>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    private eventEmitter: EventEmitter2,
    @InjectModel(WorkShop.name)
    private readonly workShopModel: Model<WorkShop>,
  ) {}
}
