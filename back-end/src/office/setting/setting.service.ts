import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Advance } from 'src/schemas/office/advance.schema';
import { WorkShop } from 'src/schemas/office/workshop.shamema';
import { FormSetting } from 'src/schemas/system/form.schema';
import { Employe } from 'src/schemas/users/employe.schema';
import { User } from 'src/schemas/users/users.schema';

@Injectable()
export class SettingService {
  constructor(
    @InjectModel(Employe.name)
    private readonly employeModel: Model<Employe>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    private eventEmitter: EventEmitter2,
    @InjectModel(WorkShop.name)
    private readonly workShopModel: Model<WorkShop>,
    @InjectModel(Advance.name)
    private readonly AdvanceMolde: Model<Advance>,
    @InjectModel(FormSetting.name)
    private readonly formSettingMolde: Model<FormSetting>,
  ) {}

  async addSettingForm(body: any, user: any) {
    const isExist = await this.formSettingMolde.findOne({
      formname: body.formname,
      wid: new Types.ObjectId(body.wid),
    });
    if (isExist) {
      return await this.formSettingMolde.findOneAndUpdate(
        { formname: body.formname },
        {
          $push: {
            signitureForm: {
              uid:
                body.uid === 'manager'
                  ? '64f0b7e6e2a1c2d3f4b5a6c7'
                  : new Types.ObjectId(body.uid),
              periority: body.periority,
            },
          },
        },
        { new: true },
      );
    }
    const data = {
      wid: body.wid,
      formname: body.formname,
      signitureForm: [
        {
          uid:
            body.uid === 'manager'
              ? '64f0b7e6e2a1c2d3f4b5a6c7'
              : new Types.ObjectId(body.uid),
          periority: body.periority,
        },
      ],
    };
    const advance = await this.formSettingMolde.create(data);
    return advance;
  }

  async getSettingForm(user: any) {
    return await this.formSettingMolde.aggregate([
      // join برای گرفتن نام کارگاه
      {
        $lookup: {
          from: 'workshops',
          localField: 'wid',
          foreignField: '_id',
          as: 'workshop',
        },
      },
      { $unwind: { path: '$workshop', preserveNullAndEmptyArrays: true } },

      // باز کردن لیست امضاها
      { $unwind: { path: '$signitureForm', preserveNullAndEmptyArrays: true } },

      // join با user برای گرفتن نام و اطلاعات کاربر
      {
        $lookup: {
          from: 'employes',
          localField: 'signitureForm.uid',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },

      // گروه‌بندی بر اساس کارگاه و فرم
      {
        $group: {
          _id: {
            wid: '$wid',
            formname: '$formname',
          },
          workshopName: { $first: '$workshop.name' },
          signitures: {
            $push: {
              userId: '$user._id',
              userName: '$user.name',
              userSemat: '$user.semat',
              periority: '$signitureForm.periority',
              createdAt: '$signitureForm.createdAt',
            },
          },
        },
      },

      // مرتب‌سازی بر اساس کارگاه و فرم
      {
        $sort: {
          workshopName: 1,
          '_id.formname': 1,
          'signitures.periority': 1,
        },
      },
    ]);
  }
}
