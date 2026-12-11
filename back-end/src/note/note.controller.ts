import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Req,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { NoteService } from './note.service';

import { FilesInterceptor } from '@nestjs/platform-express';
import { BufferedFile } from 'src/fileUpload/file.model';
import { NoteImageSned } from './interface/note.interface';
import { ChatTypeFile, Roles } from 'src/constanse/enums';
import { Request } from 'express';
import { noteDto } from './dto/note.dto';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { LocalFileService } from 'src/fileUpload/local-file.service';

@Controller({ path: 'note', version: '1' })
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
  Roles.ADMINISTRATIVE,
)
@UseGuards(AuthGuard)
export class NoteController {
  constructor(
    private readonly noteService: NoteService,
    private readonly fileService: LocalFileService,
  ) {}

  @Post('/uploads')
  @UseInterceptors(FilesInterceptor('notemedia'))
  async chatImage(
    @UploadedFiles() chatmedia: BufferedFile[],
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: false }))
    body: noteDto,
    @Req() req: Request,
  ) {
    let item: NoteImageSned = {
      uid: body.uid,
      noteContact: [],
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
          item.noteContact.push({
            noteType: ChatTypeFile.IMAGE,
            contact: uploaded_image.url,
            machineID: body.machineID ? body.machineID : 'none',
          });
        }),
      );
    }
    return this.noteService.noteImage(item, req.user);
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/text')
  async tectChat(@Body() noteDTO: noteDto, @Req() req: Request) {
    return await this.noteService.noteText(noteDTO, req.user);
  }

  @Get('/:machineId')
  async fetchCaht(@Param('machineId') machineId: string, @Req() req) {
    return await this.noteService.fetchNote(machineId, req.user);
  }
}
