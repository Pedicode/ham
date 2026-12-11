import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  ParseFilePipeBuilder,
  Post,
  Put,
  Req,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { ChatService } from './chat.service';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { ChatTypeFile, Roles } from 'src/constanse/enums';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { FilesInterceptor } from '@nestjs/platform-express';
import { BufferedFile } from 'src/fileUpload/file.model';

import { ChatDto, ConatcDTOContact, IChatContactSendDTO } from './dto/chat.dto';

import { Request } from 'express';
import { ChatImageSned } from './interface/chat.interface';
import { LocalFileService } from 'src/fileUpload/local-file.service';
import { AddEmployeGroupDTO } from 'src/office/employment/dto/add.emp.dto';

@Controller({ path: 'chat', version: '1' })
@UseGuards(RolesGuard)
@DRoles(
  Roles.FLEETMANAGER,
  Roles.ADMIN,
  Roles.FLEETMANAGER,
  Roles.REPAIRMANAGER,
  Roles.THECHNECIAN,
  Roles.DRIVER,
  Roles.EMPLOYMENT,
  Roles.EMPLYOE,
)
@UseGuards(AuthGuard)
export class ChatController {
  constructor(
    private readonly chatService: ChatService,
    private readonly fileService: LocalFileService,
  ) {}

  // @UseInterceptors(FileFieldsInterceptor([{ name: 'medias', maxCount: 10 }]))
  @Post('/uploads')
  @UseInterceptors(FilesInterceptor('chatmedia'))
  async chatImage(
    @UploadedFiles() chatmedia: BufferedFile[],
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: false }))
    body: ChatDto,
    @Req() req: Request,
  ) {
    let item: ChatImageSned = {
      reciver: body.reciver,
      sender: body.sender,
      idreciverUser: body.idreciverUser,
      chatContact: [],
    };

    const mediaMetadata = JSON.parse(body.metamedia || '[]');

    if (chatmedia.length > 0) {
      // Ensure bodyMedia and medias lengths match
      if (mediaMetadata.length !== chatmedia.length) {
        throw new BadRequestException(
          'Mismatch between media files and descriptions.',
        );
      }
      const uploadedMedia = await Promise.all(
        chatmedia.map(async (file, index) => {
          const uploaded_image = await this.fileService.upload(file, 'chat');
          item.chatContact.push({
            chatType: ChatTypeFile.IMAGE,
            contact: uploaded_image.url,
            reciver: body.reciver,
            sender: body.sender,
          });
        }),
      );
    }
    return this.chatService.chatImage(item, req.user);
  }
  @Put('/group/uploads')
  @UseInterceptors(FilesInterceptor('chatmedia'))
  async sendFileGroup(
    @UploadedFiles() chatmedia: BufferedFile[],
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: false }))
    body: IChatContactSendDTO,
    @Req() req: Request,
  ) {
    let item: IChatContactSendDTO = {
      gid: body.gid,
      chatType: body.chatType,
      contact: [],
      sender: body.sender,
    };

    const mediaMetadata = JSON.parse(body.metamedia || '[]');

    if (chatmedia.length > 0) {
      // Ensure bodyMedia and medias lengths match
      if (mediaMetadata.length !== chatmedia.length) {
        throw new BadRequestException(
          'Mismatch between media files and descriptions.',
        );
      }
      const uploadedMedia = await Promise.all(
        chatmedia.map(async (file, index) => {
          const uploaded_image = await this.fileService.upload(file, 'chat');
          item.contact = [...item.contact, uploaded_image.url];
        }),
      );
    }
    return this.chatService.sendFileGroup(item);
  }
  @HttpCode(HttpStatus.CREATED)
  @Post('/text')
  async tectChat(@Body() chatDTO: ChatDto, @Req() req: Request) {
    return await this.chatService.chat(chatDTO, req.user);
  }

  @Get('/group/unread/:gid')
  async getUnreadGroup(@Param('gid') gid: string, @Req() req: Request) {
    return await this.chatService.getUnreadGroup(gid, req.user);
  }

  @Get('/getuser/:uid')
  async getInfoUser(@Param('uid') uid: string) {
    return await this.chatService.getInfoUser(uid);
  }

  @Get('/contacts')
  async contactChat(@Req() req) {
    return await this.chatService.contactChat(req.user);
  }

  @Get('/group/adduser')
  async listGroupAdd(@Req() req) {
    return await this.chatService.listGroupAdd(req.user);
  }
  @Post('/group/add')
  async addGroup(@Body() groupAddDTo: AddEmployeGroupDTO, @Req() req) {
    return await this.chatService.addGroup(groupAddDTo, req.user);
  }
  @Get('/group/list')
  async allGroupList(@Req() req) {
    return await this.chatService.allGroupList(req.user);
  }
  @Get('/group/:idg')
  async getGroupById(@Param('idg') idg: string) {
    return await this.chatService.getGroupById(idg);
  }
  @Put('/group/send')
  async sendGroupMessage(@Body() item: IChatContactSendDTO) {
    return await this.chatService.sendGroupMessage(item);
  }

  @Get('/:idcontact')
  async fetchCaht(@Param('idcontact') idcontact: string, @Req() req) {
    return await this.chatService.fetchChat(idcontact, req.user);
  }
  @Get('/getinfo/:text')
  async getInfoTask(@Param('text') text: string) {
    return await this.chatService.getInfoTask(text);
  }
  @Put('/addcontact')
  async addConact(@Body() itemDTO: ConatcDTOContact, @Req() req: Request) {
    return await this.chatService.addConact(itemDTO, req.user);
  }
}
