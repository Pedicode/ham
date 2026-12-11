import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { Chat } from 'src/schemas/chat/chat.schema';
import { User } from 'src/schemas/users/users.schema';
import {
  ChatContactModel,
  ChatImageSned,
  ChatIntefcae,
  IChatContactSend,
} from './interface/chat.interface';
import { ChatStatuse, Roles, UserState } from 'src/constanse/enums';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { Driver } from 'src/schemas/users/driver.schema';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';
import { RequestRepair } from 'src/schemas/repair/request_repair.schema';
import { Technician } from 'src/schemas/users/technician.schema';
import { Employe } from 'src/schemas/users/employe.schema';
import { ChatConatact } from 'src/schemas/chat/contact.chat.schema';
import {
  AddEmployeGroup,
  IAddConatc,
} from 'src/office/employment/interface/add.empt.i';
import path from 'path';
import { GroupChat } from 'src/schemas/chat/group.chat.schema';
import { Result } from 'src/schemas/repair/primery_accept.schema';
import { types } from 'util';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(User.name) private readonly userModle: Model<User>,
    @InjectModel(Chat.name) private readonly chatMoldle: Model<Chat>,
    @InjectModel(Driver.name) private readonly driverModle: Model<Driver>,
    @InjectModel(FleetManager.name)
    private readonly fleetModle: Model<FleetManager>,
    @InjectModel(Repairmanager.name)
    private readonly repairModle: Model<Repairmanager>,
    private eventEmitter: EventEmitter2,
    @InjectModel(RequestRepair.name)
    private readonly requestRepairModel: Model<RequestRepair>,
    @InjectModel(Technician.name)
    private readonly technecianModel: Model<Technician>,
    @InjectModel(Employe.name)
    private readonly employeModel: Model<Employe>,
    @InjectModel(ChatConatact.name)
    private readonly chatConatactModel: Model<ChatConatact>,
    @InjectModel(GroupChat.name)
    private readonly groupChatModel: Model<GroupChat>,
  ) {}

  async chat(chatdata: ChatIntefcae, user: any) {
    // یافتن گیرنده و فرستنده
    const empt = await this.employeModel.findOne({
      _id: new Types.ObjectId(chatdata.reciver),
    });
    const send = await this.employeModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });

    // تغییرات در chatdata
    chatdata.reciver = empt.uid.toString();
    chatdata.chatContact.reciver = empt.uid.toString();
    chatdata.sender = user.sub;
    chatdata.chatContact.sender = user.sub;
    let id: string =
      chatdata.idreciverUser === chatdata.reciver
        ? chatdata.sender
        : chatdata.reciver; // هنوز از آن استفاده کنید
    // پیامی که قرار است ارسال شود
    const message = {
      userId: new Types.ObjectId(chatdata.reciver),
      message: 'chat',
    };

    // وب پوش
    const webPush = {
      userId: new Types.ObjectId(chatdata.reciver),
      title: 'پیام جدید',
      body: `پیام  از طرف ${send.name}: ${chatdata.chatContact.chatType == 'text' ? chatdata.chatContact.contact : null}`,
      icon: 'https://office.hamfix.ir/icon-192x192.png',
      badge: 'https://office.hamfix.ir/icon-192x192.png',
      image: send.imageprofile,
      data: {
        click_action: `https://office.hamfix.ir/chat`,
      },
    };

    const not = {
      userId: new Types.ObjectId(chatdata.reciver),
      message: 'refetch_chat',
    };

    // بررسی اینکه چنل چت وجود دارد یا نه
    const isChanelExist = await this.chatMoldle.findOne({
      $or: [
        {
          sender: new Types.ObjectId(user.sub),
          reciver: new Types.ObjectId(id),
        },
        {
          sender: new Types.ObjectId(id),
          reciver: new Types.ObjectId(user.sub),
        },
      ],
    });
    const adduser: IAddConatc = {
      eid: user.sub,
    };
    const myself = {
      sub: chatdata.reciver.toString(),
    };
    await this.addConact(adduser, myself);
    if (isChanelExist) {
      const chat = await this.chatMoldle.findOneAndUpdate(
        {
          _id: isChanelExist._id,
        },
        {
          $push: { chatContact: chatdata.chatContact }, // افزودن چت جدید
          $set: { chatStatuse: chatdata.chatStatuse }, // بروزرسانی وضعیت چت
        },
        { upsert: true }, // بروزرسانی چت یا ایجاد یک چت جدید
      );

      // ارسال رویداد
      this.eventEmitter.emit('message.created', message, webPush);
      this.eventEmitter.emit('not.message.created', not);

      return chat; // بازگشت چت
    }

    // در صورت عدم وجود چنل، چت جدید ایجاد می‌شود
    const data = {
      sender: new Types.ObjectId(chatdata.sender),
      reciver: new Types.ObjectId(chatdata.reciver),
      chatStatuse: chatdata.chatStatuse,
      chatContact: [chatdata.chatContact], // افزودن چت جدید به چت
    };

    const creatChat = await this.chatMoldle.create(data);
    creatChat.save();
    if (!creatChat) {
      throw new Error('Chat creation failed');
    }

    // ارسال رویدادها
    this.eventEmitter.emit('message.created', message, webPush);
    this.eventEmitter.emit('not.message.created', not);

    return creatChat; // بازگشت چت ایجاد شده
  }

  async getGroupById(idg: string) {
    const groupResult = await this.groupChatModel
      .findOne({
        _id: new Types.ObjectId(idg),
      })

      .lean();
    return groupResult;
  }
  async sendGroupMessage(item: IChatContactSend) {
    let data: any = {
      contact: item.contact,
      chatType: item.chatType,
    };
    const seen: any[] = [];
    const groupData = await this.groupChatModel.findOne({
      _id: new Types.ObjectId(item.gid),
    });
    for (const item of groupData.members) {
      const emplye = await this.employeModel.findOne({ _id: item });
      seen.push({ reciver: emplye.uid, status: ChatStatuse.SENT });
      const webPush = {
        userId: emplye.uid,
        title: 'پیام جدید',
        body: data.contact,
        icon: 'https://office.hamfix.ir/icon-192x192.png',
        badge: 'https://office.hamfix.ir/icon-192x192.png',
        image: 'https://office.hamfix.ir/icon-192x192.png',
        data: {
          click_action: `https://office.hamfix.ir/`,
        },
      };
      const not = {
        userId: emplye.uid,
        message: 'refetch_group',
      };
      this.eventEmitter.emit('not.message.created', not, webPush);
    }

    const groupResult = await this.groupChatModel.updateOne(
      {
        _id: new Types.ObjectId(item.gid),
      },
      {
        $push: {
          chatContact: {
            contact: item.contact,
            chatType: item.chatType,
            seen,
          },
        },
      },
    );

    return groupResult;
  }
  async sendFileGroup(item: IChatContactSend) {
    for (const contact of item.contact) {
      const data = {
        contact: contact,
        chatType: item.chatType,
      };
      const groupResult = await this.groupChatModel.updateOne(
        {
          _id: new Types.ObjectId(item.gid),
        },
        {
          $push: { chatContact: data },
        },
      );
      const groupData = await this.groupChatModel.findOne({
        _id: new Types.ObjectId(item.gid),
      });
      for (const item of groupData.members) {
        const emplye = await this.employeModel.findOne({ _id: item });

        const webPush = {
          userId: emplye.uid,
          title: 'پیام جدید',
          body: '',
          icon: 'https://office.hamfix.ir/icon-192x192.png',
          badge: 'https://office.hamfix.ir/icon-192x192.png',
          image: data.contact,
          data: {
            click_action: `https://office.hamfix.ir`,
          },
        };

        const not = {
          userId: emplye.uid,
          message: 'refetch_chat',
        };
        this.eventEmitter.emit('not.message.created', not, webPush);
      }
    }

    return { success: true };
  }
  async doyouhaveGroupMessage(use: any) {}
  async contactChat(user: any) {
    switch (user.role) {
      case Roles.FLEETMANAGER: {
        const fleetsWithDrivers = await this.fleetModle
          .find({ uid: new Types.ObjectId(user.sub) })
          .populate({
            path: 'drivers',
            select: 'name imageprofile _id uid',
            options: { lean: true }, // این بسیار مهم است
          })
          .select('drivers')
          .lean(); // این خط باعث میشه کل Fleet هم Lean بشه

        const fleeters = await this.fleetModle
          .find({ centrUsername: user.username })
          .select('workshop logo name _id uid')
          .lean();

        const repairment = await this.repairModle
          .find({})
          .select('workshop logo name _id uid')
          .lean();

        return [
          ...fleetsWithDrivers.flatMap((f) =>
            f.drivers.map((d) => ({ ...d, role: 'driver' })),
          ),
          ...fleeters.map((f) => ({ ...f, role: 'fleetmanager' })),
          ...repairment.map((r) => ({ ...r, role: 'repairmanager' })),
        ];
      }

      case Roles.DRIVER: {
        const driveID = await this.driverModle.findOne({
          uid: new Types.ObjectId(user.sub),
        });

        const fleeters = await this.fleetModle
          .find({ drivers: driveID._id })
          .select('workshop logo name _id uid');

        const repairment = await this.repairModle
          .find({})
          .select('workshop logo name _id uid');

        return [
          ...fleeters.map((f) => ({ ...f.toObject(), role: 'fleetmanager' })),
          ...repairment.map((r) => ({
            ...r.toObject(),
            role: 'repairmanager',
          })),
        ];
      }

      case Roles.REPAIRMANAGER: {
        const repair = await this.repairModle.findOne({
          uid: new Types.ObjectId(user.sub),
        });

        const repairs = await this.repairModle.find({
          uid: new Types.ObjectId(user.sub),
        });

        const technicianIds = repairs.flatMap((r) =>
          r.technecian.map((t) => t.idt),
        );
        const employIds = repairs.flatMap((r) =>
          r.employements.map((t) => t.eid),
        );

        const technicians = await this.technecianModel
          .find({ _id: { $in: technicianIds } })
          .select('name imageprofile _id uid');

        const employelist = await this.employeModel
          .find({ uid: { $in: employIds } })
          .select('name imageprofile _id uid');

        const uniqueFleeters = await this.requestRepairModel.aggregate([
          { $match: { repairManagerId: repair._id } },
          { $group: { _id: '$fleetId' } },
          {
            $lookup: {
              from: 'fleetmanagers',
              localField: '_id',
              foreignField: '_id',
              as: 'fleet',
            },
          },
          { $unwind: '$fleet' },
          {
            $project: {
              _id: '$fleet._id',
              name: '$fleet.name',
              logo: '$fleet.logo',
              workshop: '$fleet.workshop',
              uid: '$fleet.uid',
            },
          },
        ]);

        const drivers = await this.requestRepairModel.aggregate([
          { $match: { repairManagerId: repair._id } },
          { $group: { _id: '$driverId' } },
          {
            $lookup: {
              from: 'drivers',
              localField: '_id',
              foreignField: '_id',
              as: 'drivers',
            },
          },
          { $unwind: '$drivers' },
          {
            $project: {
              _id: '$drivers._id',
              name: '$drivers.name',
              logo: '$drivers.logo',
              workshop: '$drivers.workshop',
              uid: '$drivers.uid',
            },
          },
        ]);

        return [
          ...drivers.map((d) => ({ ...d, role: 'driver' })),
          ...uniqueFleeters.map((f) => ({ ...f, role: 'fleetmanager' })),
          ...technicians.map((t) => ({ ...t.toObject(), role: 'technecian' })),
          ...employelist.map((t) => ({ ...t.toObject(), role: 'employment' })),
        ];
      }

      case Roles.ADMIN: {
        const drivers = await this.driverModle.aggregate([
          {
            $lookup: {
              from: 'users', // نام collection مدل User
              localField: 'uid',
              foreignField: '_id',
              as: 'userInfo',
            },
          },
          {
            $unwind: {
              path: '$userInfo',
              preserveNullAndEmptyArrays: true, // اگر بعضی uid ها null باشند، حذف نشن
            },
          },
          {
            $project: {
              _id: 1,
              uid: 1,
              name: 1,
              imageprofile: 1,
              createdAt: 1,
              username: '$userInfo.username', // اگر خواستی uid بمونه
              mobile: '$userInfo.mobile',
              role: '$userInfo.role',
              state: '$userInfo.state',
            },
          },
        ]);
        const fleeters = await this.fleetModle.aggregate([
          {
            $lookup: {
              from: 'users', // نام collection مدل User
              localField: 'uid',
              foreignField: '_id',
              as: 'userInfo',
            },
          },
          {
            $unwind: {
              path: '$userInfo',
              preserveNullAndEmptyArrays: true, // اگر بعضی uid ها null باشند، حذف نشن
            },
          },
          {
            $project: {
              _id: 1,
              uid: 1,
              name: 1,
              workshop: 1,
              logo: 1,
              centrUsername: 1,
              createdAt: 1,
              username: '$userInfo.username', // اگر خواستی uid بمونه
              mobile: '$userInfo.mobile',
              role: '$userInfo.role',
              state: '$userInfo.state',
            },
          },
        ]);
        const repairment = await this.repairModle.aggregate([
          {
            $lookup: {
              from: 'users', // نام collection مدل User
              localField: 'uid',
              foreignField: '_id',
              as: 'userInfo',
            },
          },
          {
            $unwind: {
              path: '$userInfo',
              preserveNullAndEmptyArrays: true, // اگر بعضی uid ها null باشند، حذف نشن
            },
          },
          {
            $project: {
              _id: 1,
              uid: 1,
              name: 1,
              workshop: 1,
              logo: 1,
              centrUsername: 1,
              createdAt: 1,
              username: '$userInfo.username', // اگر خواستی uid بمونه
              mobile: '$userInfo.mobile',
              role: '$userInfo.role',
              state: '$userInfo.state',
            },
          },
        ]);
        const technicans = await this.technecianModel.aggregate([
          {
            $lookup: {
              from: 'users', // نام collection مدل User
              localField: 'uid',
              foreignField: '_id',
              as: 'userInfo',
            },
          },
          {
            $unwind: {
              path: '$userInfo',
              preserveNullAndEmptyArrays: true, // اگر بعضی uid ها null باشند، حذف نشن
            },
          },
          {
            $project: {
              _id: 1,
              uid: 1,
              name: 1,
              workshop: 1,
              logo: 1,
              centrUsername: 1,
              createdAt: 1,
              username: '$userInfo.username', // اگر خواستی uid بمونه
              mobile: '$userInfo.mobile',
              role: '$userInfo.role',
              state: '$userInfo.state',
            },
          },
        ]);
        // const  = await this.fleetModle.find({});
        const employelist = await this.employeModel.aggregate([
          {
            $lookup: {
              from: 'users', // نام collection مدل User
              localField: 'uid',
              foreignField: '_id',
              as: 'userInfo',
            },
          },
          {
            $unwind: {
              path: '$userInfo',
              preserveNullAndEmptyArrays: true, // اگر بعضی uid ها null باشند، حذف نشن
            },
          },
          {
            $project: {
              _id: 1,
              uid: 1,
              name: 1,
              workshop: 1,
              logo: 1,
              centrUsername: 1,
              createdAt: 1,
              username: '$userInfo.username', // اگر خواستی uid بمونه
              mobile: '$userInfo.mobile',
              role: '$userInfo.role',
              state: '$userInfo.state',
            },
          },
        ]);
        return [
          ...drivers,
          ...fleeters,
          ...repairment,
          ...technicans,
          ...employelist,
        ];
      }

      case Roles.THECHNECIAN: {
        const tec = await this.technecianModel.findOne({
          uid: new Types.ObjectId(user.sub),
        });
        const repairment = await this.repairModle.find({
          technecian: { $elemMatch: { idt: tec._id } },
        });

        return repairment.map((r) => ({
          ...r.toObject(),
          role: 'repairmanager',
        }));
      }
      case Roles.EMPLYOE || Roles.ADMINISTRATIVE: {
        const data = await this.chatConatactModel
          .findOne({
            uid: new Types.ObjectId(user.sub),
          })
          .lean();

        if (!data || !data.contacts || data.contacts.length === 0) {
          return [];
        }

        const users: {
          contacts: {
            _id: string;

            cid: {
              _id: string;
              name: string;
              imageprofile: string;
              semat: string;
            };
            unseen: number;
          }[];
        } = {
          contacts: [],
        };

        for (const item of data.contacts) {
          const u = await this.employeModel.findOne({ uid: item.cid }).lean();
          if (u) {
            users.contacts.push({
              _id: u._id.toString(),
              cid: {
                _id: u._id.toString(),
                name: u.name,
                imageprofile: u.imageprofile,
                semat: u.semat,
              },
              unseen: item.unseen,
            });
          }
        }
        return users.contacts;
      }
      case Roles.ADMINISTRATIVE: {
        const data = await this.chatConatactModel
          .findOne({
            uid: new Types.ObjectId(user.sub),
          })
          .lean();

        if (!data || !data.contacts || data.contacts.length === 0) {
          return [];
        }

        const users: {
          contacts: {
            _id: string;

            cid: {
              _id: string;
              name: string;
              imageprofile: string;
              semat: string;
            };
            unseen: number;
          }[];
        } = {
          contacts: [],
        };

        for (const item of data.contacts) {
          const u = await this.employeModel.findOne({ uid: item.cid }).lean();
          if (u) {
            users.contacts.push({
              _id: u._id.toString(),
              cid: {
                _id: u._id.toString(),
                name: u.name,
                imageprofile: u.imageprofile,
                semat: u.semat,
              },
              unseen: item.unseen,
            });
          }
        }
        return users.contacts;
      }

      default:
        return [];
    }
  }
  async fetchChat(idcontact: string, user: any) {
    const us = await this.employeModel.findOne({
      _id: new Types.ObjectId(idcontact),
    });
    // console.log(idcontact, user, us.uid);
    const chat = await this.chatMoldle.findOne({
      $or: [
        {
          sender: new Types.ObjectId(user.sub),
          reciver: us.uid,
        },
        {
          sender: us.uid,
          reciver: new Types.ObjectId(user.sub),
        },
      ],
    });

    return chat;
  }
  @OnEvent('seen_group.chat')
  async seenGroup(data: any) {
    const gid = new Types.ObjectId(data.gid);
    const messageId = new Types.ObjectId(data.messageId);
    const uid = new Types.ObjectId(data.uid);
    await this.groupChatModel.updateOne(
      {
        _id: gid,
      },
      {
        $set: {
          'chatContact.$[contact].seen.$[seenItem].status': ChatStatuse.SEEN,
        },
      },
      {
        arrayFilters: [
          { 'contact._id': messageId },
          { 'seenItem.reciver': uid },
        ],
      },
    );

    const not = {
      userId: uid,
      message: 'refetch_chat',
    };
    this.eventEmitter.emit('not.message.created', not);
  }
  @OnEvent('seen.chat')
  async seenChat(data: any) {
    const update = await this.chatMoldle.findOneAndUpdate(
      {
        sender: new Types.ObjectId(data.senderId),
        reciver: new Types.ObjectId(data.receiverId),
      },
      {
        $set: { 'chatContact.$[contact].status': ChatStatuse.SEEN },
      },
      {
        arrayFilters: [{ 'contact._id': new Types.ObjectId(data.messageId) }],
      },
    );
    const not = {
      userId: new Types.ObjectId(data.receiverId),
      message: 'refetch_chat',
    };
    this.eventEmitter.emit('not.message.created', not);
  }
  async getUnreadCount(userId: string): Promise<number> {
    const objectId = new Types.ObjectId(userId);

    const result = await this.chatMoldle.aggregate([
      {
        $match: {
          'chatContact.reciver': objectId,
        },
      },
      {
        $project: {
          unreadCount: {
            $size: {
              $filter: {
                input: '$chatContact',
                as: 'contact',
                cond: {
                  $and: [
                    { $eq: ['$$contact.reciver', objectId] },
                    { $eq: ['$$contact.status', 'SENT'] },
                  ],
                },
              },
            },
          },
        },
      },
      {
        $group: {
          _id: null,
          totalUnread: { $sum: '$unreadCount' },
        },
      },
    ]);
    const contact = await this.chatConatactModel.updateOne(
      {
        uid: new Types.ObjectId(userId),
        'contacts.cid': result[0]?.reciver,
      },
      {
        $set: {
          seen: result[0]?.totalUnread || 0,
        },
      },
    );

    return result[0]?.totalUnread || 0;
  }

  async getUnreadGroup(gid: string, user: any) {
    const objectId = new Types.ObjectId(user.sub);
    const groupId = new Types.ObjectId(gid);

    const result = await this.groupChatModel.aggregate([
      {
        $match: {
          _id: groupId,
        },
      },
      {
        $project: {
          unreadCount: {
            $size: {
              $filter: {
                input: '$chatContact',
                as: 'contact',
                cond: {
                  $not: {
                    $anyElementTrue: {
                      $map: {
                        input: '$$contact.seen',
                        as: 'seenItem',
                        in: {
                          $and: [
                            { $eq: ['$$seenItem.reciver', objectId] },
                            { $eq: ['$$seenItem.status', 'seen'] }, // حتماً 'SEEN' اینجا استفاده کن
                          ],
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ]);

    return result[0].unreadCount;
  }
  async listGroupAdd(user: any) {
    const wid = await this.employeModel.findOne({ uid: user.sub }).lean();
    const allUser = await this.employeModel
      .find({
        ...(Array.isArray(wid?.wid) &&
          wid.wid.length > 0 && {
            wid: { $in: wid.wid },
          }),
        status: UserState.ACTIVE,
      })
      .select('name imageprofile semat uid _id')
      .lean();
    return allUser;
  }

  async addGroup(items: AddEmployeGroup, user: any) {
    if (items.id) {
      const result = await this.groupChatModel.updateOne(
        {
          _id: new Types.ObjectId(items.id),
        },
        {
          $set: {
            members: items.members,
            name: items.name,
          },
        },
      );
      return result;
    }
    items.creator = user.sub;
    const result = await this.groupChatModel.create(items);
    return result;
  }
  async allGroupList(user: any) {
    const userId = new Types.ObjectId(user.sub);
    const emplye = await this.employeModel.findOne({ uid: userId });

    let orConditions: any[] = [];
    if (emplye?.uid) {
      orConditions.push({ members: { $in: [emplye._id] } });
    }
    orConditions.push({ creator: userId });
    return await this.groupChatModel.find({ $or: orConditions }).lean().exec();
  }
  async chatImage(chatdata: ChatImageSned, user: any) {
    const empt = await this.employeModel.findOne({
      _id: new Types.ObjectId(chatdata.reciver),
    });
    const send = await this.employeModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });

    // تغییرات در chatdata
    chatdata.reciver = empt.uid.toString();

    chatdata.sender = user.sub;

    let id: string =
      chatdata.idreciverUser === chatdata.reciver
        ? chatdata.sender
        : chatdata.reciver; // هنوز از آن استفاده کنید

    chatdata.chatContact.forEach((item) => {
      item.reciver = empt.uid.toString();
      item.sender = user.sub;
    });

    chatdata.reciver = empt.uid.toString();
    chatdata.sender = user.sub;

    // پیامی که قرار است ارسال شود
    const message = {
      userId: new Types.ObjectId(chatdata.reciver),
      message: 'chat',
    };
    const adduser: IAddConatc = {
      eid: user.sub,
    };
    const myself = {
      sub: chatdata.reciver.toString(),
    };
    await this.addConact(adduser, myself);

    chatdata.chatContact.forEach((item) => {
      const webPush = {
        userId: new Types.ObjectId(item.reciver),
        title: 'پیام جدید',
        body: `پیام  از طرف ${send.name}`,
        icon: 'https://office.hamfix.ir/icon-192x192.png',
        badge: 'https://office.hamfix.ir/icon-192x192.png',
        image: item.contact || 'https://office.hamfix.ir/icon-192x192.png',
        data: {
          click_action: `https://office.hamfix.ir/chat`,
        },
      };
      this.eventEmitter.emit('message.created', message, webPush);
    });
    // وب پوشchatdata.chatContact.forEach((item) => {

    const not = {
      userId: new Types.ObjectId(chatdata.reciver),
      message: 'refetch_chat',
    };

    // بررسی اینکه چنل چت وجود دارد یا نه
    const isChanelExist = await this.chatMoldle.findOne({
      $or: [
        {
          sender: new Types.ObjectId(user.sub),
          reciver: new Types.ObjectId(id),
        },
        {
          sender: new Types.ObjectId(id),
          reciver: new Types.ObjectId(user.sub),
        },
      ],
    });

    if (isChanelExist) {
      const chat = await this.chatMoldle.findOneAndUpdate(
        { _id: isChanelExist._id },
        {
          $push: {
            chatContact: {
              $each: chatdata.chatContact, // Spread the array properly
            },
          },
        },
        { upsert: true },
      );
      this.eventEmitter.emit('message.created', message);
      this.eventEmitter.emit('not.message.created', not);
      return chat;
    }
    const data = {
      sender: new Types.ObjectId(chatdata.sender),
      reciver: new Types.ObjectId(chatdata.reciver),
      chatContact: chatdata.chatContact,
    };
    const creatChat = await this.chatMoldle.create(data);
    if (!creatChat) {
      throw new Error('Chat creation failed');
    }

    this.eventEmitter.emit('message.created', message);
    this.eventEmitter.emit('not.message.created', not);

    return chatdata;
  }

  async getInfoTask(text: string) {
    let reuslt: any;
    let user: any;
    if (text.length > 0) {
      user = await this.userModle.findOne({
        $or: [
          { mobile: text },
          {
            username: text,
          },
        ],
      });

      if (user) {
        reuslt = await this.employeModel
          .findOne({
            uid: user._id,
          })
          .select('_id name semat imageprofile');
        return reuslt;
      }

      return (reuslt = await this.employeModel
        .findOne({
          name: { $regex: text.trim(), $options: 'i' },
        })
        .select('_id name semat imageprofile'));
    }
  }
  async getInfoUser(uid: string) {
    const userId = new Types.ObjectId(uid);
    return await this.employeModel.findOne({
      uid: userId,
    });
  }
  async addConact(item: IAddConatc, user: any) {
    let usetId: any;
    usetId = await this.employeModel.findOne({
      _id: item.eid,
    });
    if (!usetId) usetId = item.eid;

    const contactId = usetId.uid ? usetId.uid : usetId;

    let userChatDoc = await this.chatConatactModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });

    if (!userChatDoc) {
      // اگر کاربر وجود ندارد، ایجاد یک سند جدید با contact اولیه
      await this.chatConatactModel.create({
        uid: new Types.ObjectId(user.sub.toString()),
        contacts: [
          {
            cid: contactId,
            unseen: 0,
          },
        ],
      });
      return { success: true };
    }
    const isExit = await this.chatConatactModel.findOne({
      uid: new Types.ObjectId(user.sub.toString()),
      'contacts.cid': new Types.ObjectId(usetId),
    });
    if (!isExit) {
      const addcontact = await this.chatConatactModel.updateOne(
        {
          uid: new Types.ObjectId(user.sub),
        },
        {
          $push: {
            contacts: { cid: contactId, unseen: 0 },
          },
        },
      );
    }
    return { success: true };
  }
}
