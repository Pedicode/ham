import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Note } from 'src/schemas/note/note.schema';
import { RequestRepair } from 'src/schemas/repair/request_repair.schema';
import { Driver } from 'src/schemas/users/driver.schema';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';
import { Technician } from 'src/schemas/users/technician.schema';
import { User } from 'src/schemas/users/users.schema';
import { NoteImageSned, NoteIntefcae } from './interface/note.interface';

@Injectable()
export class NoteService {
  constructor(
    @InjectModel(User.name) private readonly userModle: Model<User>,
    @InjectModel(Note.name) private readonly noteMoldle: Model<Note>,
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
  ) {}

  async noteText(noteData: NoteIntefcae, user: any) {
    const isNoteExist = await await this.noteMoldle.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    if (isNoteExist) {
      const note = await this.noteMoldle.findOneAndUpdate(
        {
          _id: isNoteExist._id,
        },
        {
          $push: { noteContact: noteData.noteContact },
        },
        { upsert: true },
      );
      return note;
    }

    const data = {
      uid: new Types.ObjectId(user.sub),
      noteContact: [noteData.noteContact],
    };

    const creatChat = await this.noteMoldle.create(data);
    if (!creatChat) {
      throw new Error('Chat creation failed');
    }
    return creatChat;
  }

  async noteImage(noteData: NoteImageSned, user: any) {
    const isNoteExist = await await this.noteMoldle.findOne({
      uid: new Types.ObjectId(noteData.uid),
    });

    if (isNoteExist) {
      const chat = await this.noteMoldle.findOneAndUpdate(
        { _id: isNoteExist._id },
        {
          $push: {
            noteContact: {
              $each: noteData.noteContact, // Spread the array properly
            },
          },
        },
        { upsert: true },
      );
      return chat;
    }
    const data = {
      ui: new Types.ObjectId(user.sub),
      noteContact: noteData.noteContact,
    };
    const creatChat = await this.noteMoldle.create(data);
    if (!creatChat) {
      throw new Error('Chat creation failed');
    }
    return noteData;
  }

  async fetchNote(machineId: string, user: any) {
    if (machineId !== 'none') {
      const note = await this.noteMoldle.aggregate([
        {
          $match: {
            uid: new Types.ObjectId(user.sub),
            'noteContact.machineID': machineId,
          },
        },
        {
          $project: {
            uid: 1,
            createdAt: 1,
            noteContact: {
              $filter: {
                input: '$noteContact',
                as: 'item',
                cond: {
                  $eq: ['$$item.machineID', machineId],
                },
              },
            },
          },
        },
      ]);
      return note[0];
    }
    const note = await this.noteMoldle.findOne({
      uid: new Types.ObjectId(user.sub),
    });

    return note;
  }
}
