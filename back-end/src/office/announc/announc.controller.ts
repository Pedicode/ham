import { Controller, UseGuards } from '@nestjs/common';
import { AnnouncService } from './announc.service';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { LocalFileService } from 'src/fileUpload/local-file.service';

@Controller({ path: 'announc', version: '1' })
@UseGuards(RolesGuard)
@UseGuards(AuthGuard)
export class AnnouncController {
  constructor(
    private readonly announcService: AnnouncService,
    private readonly fileService: LocalFileService,
  ) {}
}
