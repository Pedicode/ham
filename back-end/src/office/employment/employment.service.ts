import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { Task } from 'src/schemas/task/task.schema';
import { Employe } from 'src/schemas/users/employe.schema';
import { User } from 'src/schemas/users/users.schema';
import {
  AddEmployeInput,
  AddWorkshop,
  EditEmployeInput,
  EditEmployeMenu,
  IAddSatuff,
} from './interface/add.empt.i';
import {
  Activiation,
  Roles,
  StatusTask,
  TypeTask,
  UserState,
} from 'src/constanse/enums';
import {
  IConatcTask,
  IEditTask,
  IReaction,
  IReportEmploye,
  IStatusTAsk,
  ITask,
} from './interface/task.i';
import { ReportEmplye } from 'src/schemas/task/report.schema';
import { EventEmitter2 } from '@nestjs/event-emitter';
import * as moment from 'moment';
import { isValidId } from 'src/util/exception';

import { ChatConatact } from 'src/schemas/chat/contact.chat.schema';
import { WorkShop } from 'src/schemas/office/workshop.shamema';
import { ConnectionSoket } from 'src/schemas/connection/connection.schema';
import { Advance } from 'src/schemas/office/advance.schema';
import { FormSetting } from 'src/schemas/system/form.schema';
import { Type } from 'class-transformer';

@Injectable()
export class EmploymentService {
  constructor(
    @InjectModel(Employe.name)
    private readonly employeModel: Model<Employe>,
    @InjectModel(Task.name)
    private readonly taskModel: Model<Task>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    @InjectModel(ReportEmplye.name)
    private readonly reportEmplyeModle: Model<ReportEmplye>,
    private eventEmitter: EventEmitter2,
    @InjectModel(ChatConatact.name)
    private readonly chatConatactModel: Model<ChatConatact>,
    @InjectModel(WorkShop.name)
    private readonly workShopModel: Model<WorkShop>,
    @InjectModel(ConnectionSoket.name)
    private readonly Connectionmodel: Model<ConnectionSoket>,
    @InjectModel(Advance.name)
    private readonly AdvanceMolde: Model<Advance>,
    @InjectModel(FormSetting.name)
    private readonly formSettingMolde: Model<FormSetting>,
  ) {}

  async createEmploye(employeData: AddEmployeInput, admin: any) {
    isValidId(admin.sub);
    // ساخت یوزر جدید برای کارمند
    const userData = {
      username: employeData.mobile,
      mobile: employeData.mobile,
      password: employeData.mobile,
      role: Roles.EMPLYOE,
      roles: employeData.roles,
      state: UserState.ACTIVE,
    };

    const user = await this.userModel.create(userData);
    if (!user || !user._id) {
      throw new HttpException(
        {
          message: 'یوزر ایجاد نشد',
          description: 'username is not correct',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }

    // ساخت اطلاعات پرسنل
    const itemdatas = {
      uid: user._id,
      name: employeData.name,
      semat: employeData.semat,
      imageprofile: '',
      accessmenu: employeData.menu,
      wid: employeData.wid,
    };

    const result = await this.employeModel.create(itemdatas);

    // گزارش ثبت پرسنل
    const reportItem = {
      creator: admin.sub,
      asinguser: user._id.toString(),
    };
    await this.reportEmplyeModle.create(reportItem);

    // اتصال به repairmanager
    const addEmplyeRepair = await this.employeModel.updateOne(
      { uid: new Types.ObjectId(admin.sub) },
      {
        $push: {
          staff: user._id,
        },
      },
    );
    const chatcontact = await this.chatConatactModel.findOne({
      uid: new Types.ObjectId(admin.sub),
    });
    if (chatcontact) {
      const updateChate = await this.chatConatactModel.updateOne(
        {
          _uid: new Types.ObjectId(admin.sub),
        },
        {
          $push: {
            contacts: { cid: user._id },
          },
        },
      );
    } else {
      const item = {
        uid: admin.sub,
        contacts: [{ cid: result._id }],
      };
      const addChatcontacr = await this.chatConatactModel.create(item);
    }

    return { success: true, message: 'کارمند با موفقیت اضافه شد' };
  }

  async createWorksope(employeData: AddWorkshop, user: any) {
    if (employeData._id) {
      const workShop = await this.workShopModel.updateOne(
        {
          _id: new Types.ObjectId(employeData._id),
        },
        {
          $set: {
            name: employeData.name,
            city: employeData.city,
            address: employeData.address,
            code: employeData.code,
          },
        },
      );
      return workShop;
    }
    employeData.uid = user.sub;
    const workShop = await this.workShopModel.create(employeData);
    if (!workShop || !workShop._id) {
      throw new HttpException(
        {
          message: 'کارگاه ایجاد نشد',
          description: 'کارگاه ایجاد نشد',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }
    const addwid = await this.employeModel.updateOne(
      {
        uid: new Types.ObjectId(user.sub),
      },
      {
        $push: {
          wid: workShop._id,
        },
      },
    );
    return { success: true, message: 'کارگاه با موفقیت اضافه شد' };
  }

  async worksop(user: any) {
    const idwid = await this.employeModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    if (!idwid || !idwid.wid || !idwid.wid.length) {
      return []; // یا throw new NotFoundException('No workshops assigned');
    }

    const workshops = await this.workShopModel.find({
      _id: { $in: idwid.wid },
    });
    return workshops;
  }
  async editEmploye(employeData: EditEmployeInput, admin: any) {
    // const unique = [...new Set(employeData.menu)];
    const employe = await this.employeModel.updateOne(
      {
        uid: new Types.ObjectId(employeData.id),
      },
      {
        $set: {
          name: employeData.name,
          semat: employeData.semat,
          status: employeData.status,
          wid: employeData.wid,
        },
      },
    );
    const useredit = await this.userModel.updateOne(
      {
        _id: new Types.ObjectId(employeData.id),
      },
      {
        $set: {
          mobile: employeData.mobile,
          state: employeData.status,
          roles: employeData.roles,
        },
      },
    );
    return { status: 'success', message: 'ویرایش با موفقیت انجام شد' };
  }

  async editEmployeMneu(employeData: EditEmployeMenu) {
    // const unique = [...new Set(employeData.menu)];
    const employe = await this.employeModel.updateOne(
      {
        uid: new Types.ObjectId(employeData.id),
      },
      {
        $set: {
          accessmenu: employeData.menu,
        },
      },
    );

    return { status: 'success', message: 'ویرایش با موفقیت انجام شد' };
  }
  async getTree(id: string, user: any) {
    if (id === 'user') id = user.sub;

    const uid = new Types.ObjectId(id);
    const root = await this.employeModel
      .findOne({
        uid: uid,
      })
      .populate('staff');
    if (!root) throw new NotFoundException();
    const tree = await buildTree.call(this, root);
    const parent = await findParent.call(this, uid);
    return { ...tree, parent: parent ? parent : null };
  }
  async getAllEmplyment(user: any) {
    const users = await getAllStaff(
      this.employeModel,
      new Types.ObjectId(user.sub),
    );
    return users;
  }
  async actionStaff(item: IAddSatuff) {
    const user = await this.employeModel.findOne({
      _id: new Types.ObjectId(item.sid),
    });
    if (item.action === 'delete') {
      const result = await this.employeModel.updateOne(
        {
          uid: new Types.ObjectId(item.eid),
        },
        {
          $pull: {
            staff: user.uid,
          },
        },
      );
      return result;
    } else if (item.action === 'add') {
      const result = await this.employeModel.updateOne(
        {
          uid: new Types.ObjectId(item.eid),
        },
        {
          $push: {
            staff: user.uid,
          },
        },
      );
      return result;
    }
  }
  async getMenuEmploye(ide: string, user: any) {
    const findUser: any = await this.employeModel.findOne({
      uid: new Types.ObjectId(ide),
    });

    return findUser.accessmenu;
  }
  async getMenu(user: any) {
    const findUser: any = await this.employeModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });

    return findUser.accessmenu;
  }
  async addTask(items: ITask, us: any) {
    let uid = us.sub;
    //

    const taskData = {
      creator: new mongoose.Types.ObjectId(uid),
      ...items,
    };
    const result = await this.taskModel.create(taskData);
    if (!result) {
      throw new HttpException(
        {
          message: 'Task creation failed',
          description: 'Unable to create task',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }
    result.save();
    const createor = await this.employeModel.findOne({
      uid: new Types.ObjectId(uid),
    });
    const message = {
      userId: items.asinguser,
      message: 'task',
    };
    const not = {
      userId: items.asinguser,
      message: 'refetch_task',
    };
    const webPush = {
      userId: items.asinguser,
      title: 'تسک جدید',
      body: `تسک جدیدی به شما اختصاص داده شده است: ${items.task}`,
      icon: 'https://office.hamfix.ir/icon-192x192.png',
      badge: 'https://office.hamfix.ir/icon-192x192.png',
      image:
        createor.imageprofile || 'https://office.hamfix.ir/icon-192x192.png',
      data: {
        click_action: 'https://office.hamfix.ir/employe/employetask',
      },
    };
    this.eventEmitter.emit('message.created', message, webPush);
    this.eventEmitter.emit('not.message.created', not);
    return result;
  }

  async editTask(items: IEditTask) {
    if (items.action === 'edit') {
      const editTask = await this.taskModel.updateOne(
        {
          _id: new Types.ObjectId(items._id),
        },
        {
          $set: {
            date: items.date,
            dateen: items.dateen,
            typetask: items.typetask,
            task: items.task,
          },
        },
      );
      return editTask;
    } else if (items.action === 'delete') {
      return await this.taskModel.deleteOne({
        _id: new Types.ObjectId(items._id),
      });
    }
  }
  async getTodayTasksByUser(userId: string, us: any) {
    let uid = us.sub;
    //
    const isuserInSub = await this.userModel
      .findOne({ _id: new Types.ObjectId(uid) })
      .exec();
    if (isuserInSub.role === Roles.EMPLOYMENT) {
      const getUidFleep = await this.userModel
        .aggregate([
          {
            $match: { 'accessUsers.mobile': isuserInSub.mobile },
          },
          {
            $project: {
              accessMenu: {
                $filter: {
                  input: '$accessUsers',
                  as: 'item',
                  cond: { $eq: ['$$item.mobile', isuserInSub.mobile] },
                },
              },
            },
          },
          {
            $project: {
              accessMenu: { $arrayElemAt: ['$accessMenu.accessmenu', 0] },
              ـ_id: 1,
            },
          },
        ])
        .exec();
      const permission =
        getUidFleep[0] &&
        getUidFleep[0].accessMenu &&
        getUidFleep[0].accessMenu.some(
          (item: any) => item === 'task_managment',
        );
      if (!permission)
        throw new HttpException(
          {
            message: 'شما مجوز دسترسی به این سرویس را ندارید',
            description: 'username is not correct',
            statusCode: HttpStatus.NOT_ACCEPTABLE,
          },
          HttpStatus.NOT_ACCEPTABLE,
        );
      uid = getUidFleep[0]._id.toString();
    }
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          creator: new mongoose.Types.ObjectId(uid),
          asinguser: new mongoose.Types.ObjectId(userId),
          status: StatusTask.OPEN,
          $or: [
            {
              $and: [
                { createdAt: { $gte: startOfToday, $lte: endOfToday } },
                { typetask: TypeTask.TODAY },
              ],
            },
            {
              $and: [
                { dateen: { $gte: startOfToday, $lte: endOfToday } },
                { typetask: TypeTask.CALLENDER },
              ],
            },
          ],
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          createdAt: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
        },
      },
    ]);
    return tasks;
  }
  async getTodayTaskEmplye(user: any) {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          asinguser: new mongoose.Types.ObjectId(user.sub),
          status: StatusTask.OPEN,
          $or: [
            {
              $and: [
                { createdAt: { $gte: startOfToday, $lte: endOfToday } },
                { typetask: TypeTask.TODAY },
              ],
            },
            {
              $and: [
                { dateen: { $gte: startOfToday, $lte: endOfToday } },
                { typetask: TypeTask.CALLENDER },
              ],
            },
          ],
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          createdAt: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
        },
      },
    ]);

    return tasks;
  }
  async getContactTasks(tid: string) {
    const tasks = await this.taskModel
      .findOne({ _id: new Types.ObjectId(tid) })
      .select('taskContent   creator asinguser ')
      .sort({ createdAt: -1 })
      .exec();
    return tasks;
  }
  async getInfoTask(uid: string) {
    const user = await this.employeModel
      .findOne({ uid: new Types.ObjectId(uid) })
      .select('name imageprofile semat')
      .exec();
    return user;
  }
  async addContactTask(item: IConatcTask, user: any) {
    const result = await this.taskModel.findOne({
      _id: new Types.ObjectId(item.idt),
    });
    const reciver = user.sub === item.reciver ? result.creator : item.reciver;
    const iscrator = user.sub === item.reciver ? true : false;
    const resiveId = await this.employeModel.findOne({
      uid: new Types.ObjectId(reciver.toString()),
    });
    const sender = await this.employeModel.findOne({
      uid: new Types.ObjectId(user.sub.toString()),
    });

    const contentItem = {
      contact: item.contact,
      reciver: reciver,
      sender: user.sub,
    };

    const task = await this.taskModel.updateOne(
      {
        _id: new Types.ObjectId(item.idt), // Convert string to ObjectId
      },
      {
        $push: {
          taskContent: contentItem,
        },
      },
    );

    const message = {
      userId: resiveId.uid,
      message: 'task',
    };
    const not = {
      userId: resiveId.uid,
      message: 'refetch_task',
    };
    const webPush = {
      userId: resiveId.uid,
      title: 'وظیفه',
      body: `پاسخ وظیفه از طرف ${sender.name}: ${contentItem.contact}`,
      icon: 'https://office.hamfix.ir/icon-192x192.png',
      badge: 'https://office.hamfix.ir/icon-192x192.png',
      image: sender.imageprofile || 'https://office.hamfix.ir/icon-192x192.png',
      data: {
        click_action: iscrator
          ? `https://office.hamfix.ir/administrative/taskmanager/today?=${item.reciver}`
          : 'https://office.hamfix.ir/employe/employetask',
      },
    };
    this.eventEmitter.emit('message.created', message, webPush);
    this.eventEmitter.emit('not.message.created', not);
    return task;
  }
  async getRoteenTasksByUser(userId: string, user: any) {
    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          creator: new mongoose.Types.ObjectId(user.sub),
          asinguser: new mongoose.Types.ObjectId(userId),
          status: StatusTask.OPEN,
          typetask: TypeTask.Roteen,
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },

          createdAt: 1,
        },
      },
      {
        $sort: {
          createdAt: -1, // مرتب‌سازی نزولی بر اساس createdAt
        },
      },
    ]);

    return tasks;
  }
  async getCalenderTasksByUser(userId: string, user: any) {
    const todayEnd = moment().endOf('day').toDate();

    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          creator: new mongoose.Types.ObjectId(user.sub),
          asinguser: new mongoose.Types.ObjectId(userId),
          status: StatusTask.OPEN,
          typetask: TypeTask.CALLENDER,
          dateen: { $gt: todayEnd }, // فقط تسک‌هایی که در آینده هستن
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
          date: 1,
          dateen: 1,
          createdAt: 1,
        },
      },
      {
        $sort: {
          createdAt: -1, // مرتب‌سازی نزولی بر اساس createdAt
        },
      },
    ]);

    return tasks;
  }

  async getRoteenTasksEmplye(user: any) {
    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          asinguser: new mongoose.Types.ObjectId(user.sub),
          status: StatusTask.OPEN,
          typetask: TypeTask.Roteen,
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
          dateen: 1,
          createdAt: 1,
        },
      },
      {
        $sort: {
          createdAt: -1, // مرتب‌سازی نزولی بر اساس createdAt
        },
      },
    ]);

    return tasks;
  }
  async getCalenderTasksEmplye(user: any) {
    const todayEnd = moment().endOf('day').toDate();

    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          asinguser: new mongoose.Types.ObjectId(user.sub),
          typetask: TypeTask.CALLENDER,
          status: StatusTask.OPEN,
          dateen: { $gt: todayEnd }, // فقط تسک‌هایی که در آینده هستن
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
          date: 1,
          dateen: 1,
          createdAt: 1,
        },
      },
      {
        $sort: {
          createdAt: -1,
        },
      },
    ]);

    return tasks;
  }
  async getFullowUpTasksByUser(userId: string, user: any) {
    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          creator: new mongoose.Types.ObjectId(user.sub),
          asinguser: new mongoose.Types.ObjectId(userId),
          status: StatusTask.CONSIDERING,
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
          createdAt: 1,
        },
      },
      {
        $sort: {
          createdAt: -1, // مرتب‌سازی نزولی بر اساس createdAt
        },
      },
    ]);

    return tasks;
  }
  async getFullowUpTasksEmplye(user: any) {
    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          asinguser: new mongoose.Types.ObjectId(user.sub),
          status: StatusTask.CONSIDERING,
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
          createdAt: 1,
        },
      },
      {
        $sort: {
          createdAt: -1, // مرتب‌سازی نزولی بر اساس createdAt
        },
      },
    ]);

    return tasks;
  }
  async getClosedTasksByUser(userId: string, user: any) {
    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          creator: new mongoose.Types.ObjectId(user.sub),
          asinguser: new mongoose.Types.ObjectId(userId),
          status: StatusTask.CLOSED,
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
          status: 1,
          createdAt: 1,
        },
      },
      {
        $sort: {
          createdAt: -1, // مرتب‌سازی نزولی بر اساس createdAt
        },
      },
    ]);

    return tasks;
  }
  async getClosedTasksEmploye(user: any) {
    const tasks = await this.taskModel.aggregate([
      {
        $match: {
          asinguser: new mongoose.Types.ObjectId(user.sub),
          status: StatusTask.CLOSED,
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
          status: 1,
          createdAt: 1,
        },
      },
      {
        $sort: {
          createdAt: -1, // مرتب‌سازی نزولی بر اساس createdAt
        },
      },
    ]);

    return tasks;
  }

  async statusTask(item: IStatusTAsk) {
    const result = await this.taskModel.updateOne(
      {
        _id: new Types.ObjectId(item.idt),
      },
      {
        $set: {
          status: item.status,
        },
      },
    );
    return result;
  }

  async addReportEmploye(item: IReportEmploye, user: any) {
    const empt: any = await this.employeModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    const findUser = await this.userModel.findOne({
      _id: new Types.ObjectId(user.sub),
    });
    const resiveId = await this.reportEmplyeModle.findOne({
      asinguser: new Types.ObjectId(user.sub),
    });
    const result = await this.reportEmplyeModle.updateOne(
      {
        asinguser: new Types.ObjectId(user.sub),
      },
      {
        $push: {
          reportContent: { contact: item.contact },
        },
      },
    );
    const message = {
      userId: resiveId.creator,
      message: 'report',
    };
    const not = {
      userId: resiveId.creator,
      message: 'refetch_report',
    };
    const webPush = {
      userId: resiveId.creator,
      title: 'گزارش کار جدید',
      body: `گزارش کار  از طرف ${empt.name}`,
      icon: 'https://office.hamfix.ir/icon-192x192.png',
      badge: 'https://office.hamfix.ir/icon-192x192.png',
      image: empt.imageprofile || 'https://office.hamfix.ir/icon-192x192.png',
      data: {
        click_action: `https://office.hamfix.ir/page?route=tasklistview`,
      },
    };
    this.eventEmitter.emit('message.created', message, webPush);
    this.eventEmitter.emit('not.message.created', not);
    return result;
  }
  async addReaction(item: IReaction) {
    const findReport = await this.reportEmplyeModle.findOne({
      asinguser: new Types.ObjectId(item.idr),
    });
    const result = await this.reportEmplyeModle.updateOne(
      {
        _id: findReport._id,
        'reportContent._id': new Types.ObjectId(item.ids),
      },
      {
        $set: {
          'reportContent.$.emoji': item.emoji,
        },
      },
    );

    return result;
  }
  async getGroupedReportContentsByDate(user: any) {
    return this.reportEmplyeModle.aggregate([
      { $match: { asinguser: new mongoose.Types.ObjectId(user.sub) } },
      { $unwind: '$reportContent' },
      {
        $group: {
          _id: {
            year: { $year: '$reportContent.createdAt' },
            month: { $month: '$reportContent.createdAt' },
            day: { $dayOfMonth: '$reportContent.createdAt' },
          },
          contents: { $push: '$reportContent' },
        },
      },
      {
        $project: {
          _id: 0,
          date: {
            $concat: [
              { $toString: '$_id.year' },
              '/',
              {
                $cond: [
                  { $lt: ['$_id.month', 10] },
                  { $concat: ['0', { $toString: '$_id.month' }] },
                  { $toString: '$_id.month' },
                ],
              },
              '/',
              {
                $cond: [
                  { $lt: ['$_id.day', 10] },
                  { $concat: ['0', { $toString: '$_id.day' }] },
                  { $toString: '$_id.day' },
                ],
              },
            ],
          },
          contents: 1,
        },
      },
      {
        $sort: { date: -1 },
      },
    ]);
  }

  async getGroupedReportContentsByID(uid: string) {
    return this.reportEmplyeModle.aggregate([
      { $match: { asinguser: new mongoose.Types.ObjectId(uid) } },
      { $unwind: '$reportContent' },
      {
        $group: {
          _id: {
            year: { $year: '$reportContent.createdAt' },
            month: { $month: '$reportContent.createdAt' },
            day: { $dayOfMonth: '$reportContent.createdAt' },
          },
          contents: { $push: '$reportContent' },
        },
      },
      {
        $project: {
          _id: 0,
          date: {
            $concat: [
              { $toString: '$_id.year' },
              '/',
              {
                $cond: [
                  { $lt: ['$_id.month', 10] },
                  { $concat: ['0', { $toString: '$_id.month' }] },
                  { $toString: '$_id.month' },
                ],
              },
              '/',
              {
                $cond: [
                  { $lt: ['$_id.day', 10] },
                  { $concat: ['0', { $toString: '$_id.day' }] },
                  { $toString: '$_id.day' },
                ],
              },
            ],
          },
          contents: 1,
        },
      },
      {
        $sort: { date: -1 },
      },
    ]);
  }

  async getUserTaskStats(userId: string) {
    const objectId = new Types.ObjectId(userId);
    const todayStart = moment().startOf('day').toDate();
    const todayEnd = moment().endOf('day').toDate();

    const result = await this.taskModel.aggregate([
      {
        $match: {
          $or: [{ creator: objectId }, { asinguser: objectId }],
        },
      },
      {
        $facet: {
          doneTasks: [{ $match: { status: 'closed' } }, { $count: 'count' }],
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

    return {
      doneTasks: result[0].doneTasks[0]?.count || 0,
      todayTasks: result[0].todayTasks[0]?.count || 0,
      routineTasks: result[0].routineTasks[0]?.count || 0,
      consideringTasks: result[0].consideringTasks[0]?.count || 0,
      callenderTasks: result[0].callenderTasks[0]?.count || 0,
      overdueTasks: result[0].overdueTasks[0]?.count || 0,
    };
  }
  async getUserTaskStatsEmplye(user: any) {
    const objectId = new Types.ObjectId(user.sub);
    const todayStart = moment().startOf('day').toDate();
    const todayEnd = moment().endOf('day').toDate();
    const result = await this.taskModel.aggregate([
      {
        $match: {
          asinguser: objectId,
        },
      },
      {
        $facet: {
          doneTasks: [{ $match: { status: 'closed' } }, { $count: 'count' }],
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

    return {
      doneTasks: result[0].doneTasks[0]?.count || 0,
      todayTasks: result[0].todayTasks[0]?.count || 0,
      routineTasks: result[0].routineTasks[0]?.count || 0,
      consideringTasks: result[0].consideringTasks[0]?.count || 0,
      callenderTasks: result[0].callenderTasks[0]?.count || 0,
      overdueTasks: result[0].overdueTasks[0]?.count || 0,
    };
  }

  async getDoNotDoneTAsk(userId) {
    const objectId = new Types.ObjectId(userId);
    const todayStart = moment().startOf('day').toDate();
    const todayEnd = moment().endOf('day').toDate();
    const matchExpiredOpenTasks = await this.taskModel.aggregate([
      {
        $match: {
          status: 'open',
          asinguser: new Types.ObjectId(userId),
          $or: [
            {
              typetask: TypeTask.TODAY,
              createdAt: { $lt: todayStart },
            },
            {
              typetask: TypeTask.CALLENDER,
              dateen: { $lt: todayStart }, // فقط قبل از امروز
            },
          ],
        },
      },
      {
        $addFields: {
          sortedTaskContent: {
            $reverseArray: {
              $sortArray: {
                input: '$taskContent',
                sortBy: { createdAt: 1 },
              },
            },
          },
        },
      },
      {
        $project: {
          task: 1,
          lastMessage: {
            $ifNull: [
              {
                $arrayElemAt: ['$sortedTaskContent', 0],
              },
              {
                contact: 'پیامی ثبت نشده است',
                createdAt: null,
                sender: null,
                reciver: null,
              },
            ],
          },
          status: 1,
          createdAt: 1,
          dateen: 1,
          typetask: 1,
        },
      },
      {
        $sort: {
          createdAt: -1, // مرتب‌سازی نزولی بر اساس createdAt
        },
      },
    ]);
    return matchExpiredOpenTasks;
  }
  async profile(user: any) {
    const result = await this.employeModel
      .findOne({ uid: new mongoose.Types.ObjectId(user.sub) })
      .select(' -uid -createdAt')
      .populate({ path: 'uid', select: '_id username mobile role roles' })
      .exec();
    if (!result)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );

    return result;
  }

  async websoketDetailsAdminChek() {
    const result = await this.Connectionmodel.find({})
      .populate({
        path: 'uid',
        select: 'username role -_id',
      })
      .select('-token');
    return result;
  }
  async getEmployeConnections() {
    // 1. گرفتن همه پرسنل
    const employes = await this.employeModel
      .find({ status: Activiation.ACTIVE })
      .lean();
    if (!employes)
      throw new HttpException('پرسنلی وجود ندارد', HttpStatus.NOT_FOUND);
    // 2. گرفتن همه اتصالات از ConnectionSoket
    const connections = await this.Connectionmodel.find().lean();

    // 3. ساخت مپ uid به اتصال برای سریع دسترسی
    const connectionMap = new Map<string, ConnectionSoket>();
    connections.forEach((conn) => {
      connectionMap.set(conn.uid.toString(), conn);
    });

    // 4. ترکیب اطلاعات و افزودن وضعیت
    const result = employes.map((emp) => {
      const connection = connectionMap.get(emp.uid.toString());
      if (connection) {
        return {
          name: emp.name,
          userId: emp.uid,
          connectedAt: connection.connectedAt,
          disconnectedAt: connection.disconnectedAt || null,
          status: connection.disconnectedAt ? 'آفلاین' : 'آنلاین',
        };
      } else {
        return {
          name: emp.name,
          image: emp.imageprofile,
          userId: emp.uid,
          connectedAt: null,
          disconnectedAt: null,
          status: 'هرگز متصل نشده است',
        };
      }
    });

    return result;
  }
  async advance(body: any, user: any) {
    const uid = new Types.ObjectId(user.user);
    const settinform = await this.formSettingMolde.findOne({
      formname: 'advance',
    });
    let addSigniture: any[] = [];
    for (const item of settinform.signitureForm) {
      if (item.uid.toString() === '64f0b7e6e2a1c2d3f4b5a6c7') {
        const emplye = await this.employeModel.findOne({
          staff: new Types.ObjectId(uid),
        });
        if (emplye) {
          const check = settinform.signitureForm.some(
            (d) => d.uid.toString() === emplye._id.toString(),
          );
          if (!check) {
            addSigniture.push({
              eid: emplye._id,
            });
          }
        }
      } else {
        addSigniture.push({
          eid: item.uid,
        });
      }
    }
    const data = {
      ...body,
      uid,
      signiture: addSigniture,
    };
    const advance = await this.AdvanceMolde.create(data);
    return advance;
  }
  async getAdvanceById(user: any) {}
  async groupByWorkshop() {
    const result = await this.employeModel.aggregate([
      // فقط کارمندان فعال
      { $match: { status: 'active' } },

      // باز کردن آرایه wid
      { $unwind: '$wid' },

      // join با کالکشن کارگاه‌ها
      {
        $lookup: {
          from: 'workshops', // نام کالکشن در MongoDB (توجه کن جمع زده بشه)
          localField: 'wid',
          foreignField: '_id',
          as: 'workshop',
        },
      },

      // باز کردن آرایه workshop برای دسترسی به فیلد name
      { $unwind: '$workshop' },

      // گروه‌بندی بر اساس کارگاه
      {
        $group: {
          _id: '$wid',
          workshop: { $first: '$workshop.name' },
          employees: {
            $push: {
              _id: '$_id',
              name: '$name',
              semat: '$semat',
              imageprofile: '$imageprofile',
              status: '$status',
            },
          },
        },
      },

      // مرتب‌سازی بر اساس نام کارگاه
      { $sort: { workshop: 1 } },
    ]);

    return result;
  }
}

async function getAllStaff(
  employeModel,
  uid: Types.ObjectId,
  visited = new Set<string>(),
): Promise<any[]> {
  const result: any[] = [];

  const uidStr = uid.toString();
  if (visited.has(uidStr)) return result;
  visited.add(uidStr);

  const employe = await employeModel.findOne({ uid }).exec();
  if (!employe || !Array.isArray(employe.staff) || employe.staff.length === 0)
    return result;

  for (const staffId of employe.staff) {
    const staffIdStr = staffId.toString();

    if (!visited.has(staffIdStr)) {
      visited.add(staffIdStr); // قبل از فراخوانی recursive اضافه می‌کنیم

      const staffEmploye = await employeModel
        .findOne({ uid: staffId })
        .populate({ path: 'uid', select: 'username _id mobile roles' })
        .exec();

      if (staffEmploye) {
        result.push(staffEmploye);
        const subStaff = await getAllStaff(employeModel, staffId, visited);
        result.push(...subStaff);
      }
    }
  }

  return result;
}

async function buildTree(employe: any): Promise<any> {
  if (!employe) return null;

  // گرفتن شماره موبایل از user (براساس uid در employe)
  const user = await this.userModel.findById(employe.uid).select('mobile');

  let children: any[] = [];
  if (Array.isArray(employe.staff)) {
    children = await Promise.all(
      employe.staff.map(async (childId) => {
        const childEmploye = await this.employeModel.findOne({ uid: childId });
        return await buildTree.call(this, childEmploye);
      }),
    );
  }

  return {
    id: employe._id,
    name: employe.name,
    image: employe.imageprofile,
    semat: employe.semat,
    mobile: user?.mobile || null,
    role: employe.role,
    children: children.filter(Boolean),
  };
}
async function findParent(uid: string): Promise<any> {
  const parent = await this.employeModel.findOne({ staff: uid });

  if (!parent) return null;

  const user = await this.userModel.findById(parent.uid).select('mobile');

  return {
    id: parent._id,
    name: parent.name,
    image: parent.imageprofile,
    semat: parent.semat,
    mobile: user?.mobile || null,
    role: parent.role,
  };
}
