import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Cron, CronExpression } from '@nestjs/schedule';
import moment from 'moment';
import { DateTime } from 'luxon';

import { Model } from 'mongoose';
import {
  AllarmStatuse,
  Roles,
  StatusTask,
  TypeAllarmStatuse,
  TypeTask,
} from 'src/constanse/enums';
import { Allarm } from 'src/schemas/alarm/alarm.schema';
import { ChangeOil } from 'src/schemas/machine/change_oil.schema';
import { MachineUser } from 'src/schemas/machine/user.machine.schema';
import { Task } from 'src/schemas/task/task.schema';
import { Driver } from 'src/schemas/users/driver.schema';
import { Employe } from 'src/schemas/users/employe.schema';
import { User } from 'src/schemas/users/users.schema';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ScheduletaskService {
  constructor(
    @InjectModel(Driver.name) private readonly driverModle: Model<Driver>,
    @InjectModel(MachineUser.name)
    private readonly machineUserModel: Model<MachineUser>,

    @InjectModel(User.name)
    private readonly UserModle: Model<User>,
    @InjectModel(ChangeOil.name)
    private readonly changeOilModel: Model<ChangeOil>,
    @InjectModel(Employe.name)
    private readonly employeModle: Model<Employe>,
    @InjectModel(Task.name)
    private readonly taskModel: Model<Task>,
    @InjectModel(Allarm.name)
    private readonly allarmModel: Model<Allarm>,
    private eventEmitter: EventEmitter2,
    private readonly configService: ConfigService,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_8AM)
  async checkKilometers() {
    const results = await this.machineUserModel.aggregate([
      {
        $match: {
          'driverId.status': 'active',
        },
      },
      {
        $unwind: '$driverId',
      },
      {
        $project: {
          uid: '$driverId.uid',
          kilometer: '$kilometers.kilometer',
        },
      },
      {
        $lookup: {
          from: 'users', // Adjust collection name if different
          localField: 'uid',
          foreignField: '_id',
          as: 'user',
        },
      },
      {
        $unwind: {
          path: '$user',
          preserveNullAndEmptyArrays: true,
        },
      },
    ]);
    if (results)
      results.forEach(async (item) => {
        const driver = await this.driverModle.findOne({ uid: item.uid });
        const message = {
          userId: driver._id,
          message: 'راننده محترم لطفا کیلومتر خود را ثبت کنید',
        };
        this.eventEmitter.emit('message.created', message);
      });
  }

  @Cron(CronExpression.EVERY_7_HOURS)
  async oil() {
    const result = await this.changeOilModel.aggregate([
      {
        $match: {
          'operations.Services.allarmStatus': 'pending',
        },
      },
      {
        $unwind: '$machineID',
      },
      {
        $lookup: {
          from: 'machineusers', // Adjust if needed
          localField: 'machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: '$machine', // 👈 Unwrap the machine array into an object
      },
      {
        $match: {
          'machine.driverId.status': 'active',
        },
      },
      {
        $project: {
          operations: {
            Services: 1,
          },
          machine: {
            driverId: 1,
          },
        },
      },
    ]);
    if (result) {
      result.forEach(async (item) => {
        const kilometer = await this.machineUserModel.findOne({
          _id: item._id,
        });
        const uidDribver = item.machine.driverId;

        item.operations.forEach((service) => {
          service.Services.forEach((element) => {
            if (element.allarmStatus === 'pending') {
              uidDribver.forEach(async (drive) => {
                const driverId = await this.driverModle.findOne({
                  uid: drive.uid,
                });

                if (element.needChange >= kilometer) {
                  const message = {
                    userId: driverId._id,
                    message: `${element.service} بررسی شود`,
                  };
                  this.eventEmitter.emit('message.created', message);
                }
              });
            }
          });
        });
      });
    }
  }

  @Cron('0 8,11,14,17,20,23 * * *')
  async checkUser() {
    const todayStart = moment().startOf('day').toDate();
    const todayEnd = moment().endOf('day').toDate();
    const empty = await this.employeModle.find({
      role: Roles.EMPLYOE,
    });
    if (empty)
      empty.forEach(async (item) => {
        const result: any = await this.taskModel.aggregate([
          {
            $match: {
              asinguser: item.uid,
            },
          },
          {
            $facet: {
              doneTasks: [
                { $match: { status: 'closed' } },
                { $count: 'count' },
              ],
              todayTasks: [
                {
                  $match: {
                    status: StatusTask.OPEN,
                    $or: [
                      {
                        typetask: TypeTask.TODAY,
                        createdAt: { $gte: todayStart, $lte: todayEnd },
                      },
                      {
                        typetask: TypeTask.CALLENDER,
                        dateen: { $gte: todayStart, $lte: todayEnd },
                      },
                    ],
                  },
                },
                { $count: 'count' },
              ],
              routineTasks: [
                { $match: { typetask: 'roteen', status: StatusTask.OPEN } },
                { $count: 'count' },
              ],
              consideringTasks: [
                { $match: { status: 'considering' } },
                { $count: 'count' },
              ],
              callenderTasks: [
                {
                  $match: {
                    typetask: 'Callender',
                    dateen: { $gt: todayEnd },
                  },
                },
                { $count: 'count' },
              ],
              overdueTasks: [
                {
                  $match: {
                    status: StatusTask.OPEN,
                    $or: [
                      {
                        typetask: TypeTask.TODAY,
                        createdAt: { $lt: todayStart },
                      },
                      {
                        typetask: TypeTask.CALLENDER,
                        dateen: { $lt: todayStart },
                      },
                    ],
                  },
                },
                { $count: 'count' },
              ],
            },
          },
        ]);
        const message = {
          userId: result.uid,
          message: 'report',
        };
        const webPush = {
          userId: item.uid,
          title: 'وظیفه',
          body: generateTaskSummary(result),
          icon: 'https://office.hamfix.ir/icon-192x192.png',
          badge: 'https://office.hamfix.ir/icon-192x192.png',
          image: 'https://office.hamfix.ir/icon-192x192.png',
          data: {
            click_action: 'https://office.hamfix.ir',
          },
        };

        this.eventEmitter.emit('message.created', message, webPush);
      });
  }

  @Cron('0 8,10,12 * * *')
  async openTheApp() {
    const empty = await this.employeModle.find({});
    empty.forEach(async (item) => {
      const message = {
        userId: item.uid,
        message: 'report',
      };
      const webPush = {
        userId: item.uid,
        title: 'وظیفه',
        body: `لطفاً به سامانه نرم‌افزار مراجعه فرمایید و گزارش روزانه و وظایف دریافتی خود را بررسی و در صورت امکان انجام دهید.
از همکاری شما سپاسگزاریم.`,
        icon: 'https://office.hamfix.ir/icon-192x192.png',
        badge: 'https://office.hamfix.ir/icon-192x192.png',
        image: 'https://office.hamfix.ir/icon-192x192.png',
        data: {
          click_action: 'https://office.hamfix.ir',
        },
      };
      this.eventEmitter.emit('message.created', message, webPush);
    });
  }
  @Cron(CronExpression.EVERY_30_SECONDS)
  async remidnderWeb() {
    const results = await this.allarmModel.find({
      status: AllarmStatuse.PENDING,
    });
    const now = DateTime.now().setZone('Asia/Tehran').startOf('day');

    for (const item of results) {
      let shouldSend = false;
      if (item.type === TypeAllarmStatuse.DATETIME) {
        if (isDateNear(item.dateen.toString())) {
          shouldSend = isTimeNearFullDate(item.time);
        }
      }
      if (item.type === TypeAllarmStatuse.DAILY) {
        shouldSend = isTimeNearFullDate(item.time);
      }
      if (shouldSend) {
        const updateSend = await this.allarmModel.updateOne(
          {
            _id: item._id,
          },
          {
            $set: {
              status: AllarmStatuse.DONE,
            },
          },
        );
        const message = {
          userId: item.uid,
          message: 'reminder',
        };
        const webPush = {
          userId: item.uid,
          title: 'یاداوری',
          icon: this.configService.get<string>('ICON_URL'),
          badge: this.configService.get<string>('BADGE_URL'),
          body: item.message,
          image: this.configService.get<string>('IMAGE_URL'),
          data: {
            url: this.configService.get<string>('CLICK_ACTION_URL'),
          },
        };

        this.eventEmitter.emit('message.created', message, webPush);
      }
    }
  }
}

function generateTaskSummary(result: any): string {
  const tasks = {
    done: result[0].doneTasks[0]?.count || 0,
    today: result[0].todayTasks[0]?.count || 0,
    routine: result[0].routineTasks[0]?.count || 0,
    considering: result[0].consideringTasks[0]?.count || 0,
    callender: result[0].callenderTasks[0]?.count || 0,
    overdue: result[0].overdueTasks[0]?.count || 0,
  };

  const parts: string[] = [];

  if (tasks.done) parts.push(`${tasks.done} تسک انجام شده`);
  if (tasks.today) parts.push(`${tasks.today} تسک برای امروز`);
  if (tasks.routine) parts.push(`${tasks.routine} تسک روتین`);
  if (tasks.considering) parts.push(`${tasks.considering} تسک در حال بررسی`);
  if (tasks.callender) parts.push(`${tasks.callender} تسک در تقویم`);
  if (tasks.overdue) parts.push(`${tasks.overdue} تسک عقب‌افتاده`);

  if (parts.length === 0) return 'کاربر محترم، هیچ تسکی برای شما ثبت نشده است.';

  return `کاربر محترم، ${parts.join('، ')} دارید.`;
}
// برای مقایسه زمان روزانه بدون توجه به تاریخ

// برای مقایسه زمان دقیق بر اساس تاریخ و ساعت

function isDateNear(targetStr: string): boolean {
  const now = DateTime.now().setZone('Asia/Tehran').startOf('day');
  // اینجا چون تاریخ مثل Wed Oct ... هست باید از JSDate استفاده کنیم
  const target = DateTime.fromJSDate(new Date(targetStr), {
    zone: 'Asia/Tehran',
  }).startOf('day');

  const oneDayBefore = target.minus({ days: 1 });
  const oneDayAfter = target.plus({ days: 1 });

  return (
    now.equals(target) || now.equals(oneDayBefore) || now.equals(oneDayAfter)
  );
}

function isTimeNearFullDate(dateStr: string, diffMinutes = 5): boolean {
  const now = DateTime.now().setZone('Asia/Tehran');
  const target = DateTime.fromJSDate(new Date(dateStr), {
    zone: 'Asia/Tehran',
  });
  const diffInMinutes = target.diff(now, 'minutes').toObject().minutes ?? 0;
  return Math.abs(diffInMinutes) <= diffMinutes;
}
