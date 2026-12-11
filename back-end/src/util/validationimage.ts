import { Injectable, PipeTransform, BadRequestException } from '@nestjs/common';
import { BufferedFile } from 'src/fileUpload/file.model';

@Injectable()
export class CustomFileValidationPipe implements PipeTransform {
  constructor(
    private readonly maxSize = 2 * 1024 * 1024, // 2MB
    private readonly allowedTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
    ],
  ) {}

  transform(file: BufferedFile) {
    if (!file) {
      throw new BadRequestException('فایلی ارسال نشده است.');
    }

    // چک کردن نوع فایل
    if (!this.allowedTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        'نوع فایل تصویر باید jpg، jpeg، png یا gif باشد.',
      );
    }

    // چک کردن اندازه فایل
    if (file.size > this.maxSize) {
      throw new BadRequestException(
        'حجم فایل تصویر نباید بیشتر از ۲ مگابایت باشد.',
      );
    }

    return file;
  }
}
