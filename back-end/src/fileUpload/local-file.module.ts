import { Module } from '@nestjs/common';
import { LocalFileService } from './local-file.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  providers: [LocalFileService],
  exports: [LocalFileService], // برای دسترسی از ماژول‌های دیگر
})
export class LocalFileModule {}
