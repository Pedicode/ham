// src/upload/local-file.service.ts

import {
  Injectable,
  Logger,
  HttpException,
  HttpStatus,
  Next,
} from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { BufferedFile } from './file.model';
import { mkdirSync } from 'fs';
import * as sharp from 'sharp';
import { execSync } from 'child_process';
import { ConfigService } from '@nestjs/config';
type MediaType = 'profile' | 'cover' | 'post';

@Injectable()
export class LocalFileService {
  constructor(private configService: ConfigService) {}
  private readonly logger = new Logger('LocalFileService');

  private baseUploadPath = path.join(__dirname, '..', '..', 'uploads');

  /**
   * آپلود یک فایل
   */

  async upload(
    file: BufferedFile,
    folder: string = 'profile',
    mediaType: MediaType = 'profile',
    index: number = 0,
  ): Promise<{ url: string }> {
    this.validateFile(file);

    const folderPath = path.join(this.baseUploadPath, folder);
    this.ensureDirectoryExists(folderPath);

    const timestamp = Date.now().toString();
    const hashedName = crypto
      .createHash('md5')
      .update(timestamp + index.toString())
      .digest('hex');
    const extension = path.extname(file.originalname).toLowerCase();
    const filename = `${hashedName}${extension}`;
    const filePath = path.join(folderPath, filename);

    try {
      if (['.mp4', '.mov', '.webm'].includes(extension)) {
        // ویدیو - فقط کاهش حجم بدون بریدن
        const tempPath = filePath + '_temp' + extension;
        fs.writeFileSync(tempPath, file.buffer);

        const cmd = `ffmpeg -i "${tempPath}" -vf "scale='min(1080,iw)':'min(1350,ih)':force_original_aspect_ratio=decrease" -c:v libx264 -b:v 1500k -preset fast -c:a aac -b:a 128k "${filePath}"`;
        this.logger.log(`Running ffmpeg: ${cmd}`);
        execSync(cmd, { stdio: 'inherit' });
        fs.unlinkSync(tempPath);
      } else if (['.jpg', '.jpeg', '.png', '.webp'].includes(extension)) {
        // عکس - حفظ نسبت و کاهش حجم
        let width = 1080,
          height = 1350,
          quality = 80;

        if (mediaType === 'profile') {
          width = 500;
          height = 500;
          quality = 90;
        } else if (mediaType === 'cover') {
          width = 1200;
          height = 675;
          quality = 85;
        }

        const image = sharp(file.buffer)
          .rotate() // اصلاح جهت عکس موبایل
          .resize({
            width,
            height,
            fit: 'inside', // 🔹 حفظ نسبت، بدون بریدن
            withoutEnlargement: true, // 🔹 اگر تصویر کوچکتر است بزرگ نشود
          });

        if (extension === '.png') await image.png({ quality }).toFile(filePath);
        else if (extension === '.webp')
          await image.webp({ quality }).toFile(filePath);
        else await image.jpeg({ quality }).toFile(filePath);
      } else {
        // سایر فایل‌ها
        fs.writeFileSync(filePath, file.buffer);
      }
    } catch (err) {
      this.logger.error(`File processing failed: ${err.message}`, err.stack);
      throw new HttpException(
        'File processing failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    if (!fs.existsSync(filePath)) {
      this.logger.error(`File not found after write: ${filePath}`);
      throw new HttpException(
        'File upload failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    const url = `${this.configService.get('HOST')}/uploads/${folder}/${filename}`;
    return { url };
  }
  /**
   * آپلود چندین فایل
   */
  async uploads(
    file: BufferedFile,
    folder: string = 'profile',
    mediaType: MediaType = 'profile',
    index: number = 0, // برای نام یکتا
  ): Promise<{ url: string }> {
    this.validateFile(file);

    const folderPath = path.join(this.baseUploadPath, folder);
    this.ensureDirectoryExists(folderPath);

    const timestamp = Date.now().toString();
    const hashedName = crypto
      .createHash('md5')
      .update(timestamp + index.toString())
      .digest('hex');
    const extension = path.extname(file.originalname).toLowerCase();
    const filename = `${hashedName}${extension}`;
    const filePath = path.join(folderPath, filename);

    try {
      if (['.mp4', '.mov', '.webm'].includes(extension)) {
        // ویدیو
        const tempPath = filePath + '_temp' + extension;
        fs.writeFileSync(tempPath, file.buffer);

        let width = 1080;
        let height = 1350;
        if (mediaType === 'profile') {
          width = 500;
          height = 500;
        } else if (mediaType === 'cover') {
          width = 1200;
          height = 675;
        }

        const cmd = `ffmpeg -i "${tempPath}" -vf "scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2" -c:v libx264 -b:v 1500k -preset fast -c:a aac -b:a 128k "${filePath}"`;
        this.logger.log(`Running ffmpeg: ${cmd}`);
        execSync(cmd, { stdio: 'inherit' });
        fs.unlinkSync(tempPath);
      } else if (['.jpg', '.jpeg', '.png', '.webp'].includes(extension)) {
        // عکس
        let width = 1080,
          height = 1350,
          quality = 80;
        if (mediaType === 'profile') {
          width = 500;
          height = 500;
          quality = 90;
        } else if (mediaType === 'cover') {
          width = 1200;
          height = 675;
          quality = 85;
        }

        const image = sharp(file.buffer)
          .rotate() // 🔹 اصلاح جهت عکس موبایل
          .resize({
            width,
            height,
            fit: 'cover', // 🔹 بدون حاشیه سیاه، تصویر برش داده می‌شود
            position: 'centre',
          });

        if (extension === '.png') await image.png({ quality }).toFile(filePath);
        else if (extension === '.webp')
          await image.webp({ quality }).toFile(filePath);
        else await image.jpeg({ quality }).toFile(filePath);
      } else {
        // سایر فایل‌ها
        fs.writeFileSync(filePath, file.buffer);
      }
    } catch (err) {
      this.logger.error(`File processing failed: ${err.message}`, err.stack);
      throw new HttpException(
        'File processing failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    if (!fs.existsSync(filePath)) {
      this.logger.error(`File not found after write: ${filePath}`);
      throw new HttpException(
        'File upload failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    const url = `${process.env.HOST || 'http://localhost:3000'}/uploads/${folder}/${filename}`;
    this.logger.log(`File uploaded successfully: ${filePath}`);
    return { url };
  }

  /**
   * حذف یک فایل
   */
  async deleteFile(folder: string, filename: string) {
    const filePath = path.join(this.baseUploadPath, folder, filename);
    if (fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
        this.logger.log(`File deleted: ${filePath}`);
        return { message: 'Deleted successfully' };
      } catch (err) {
        Next();
      }
    } else {
      Next();
    }
  }

  /**
   * اعتبارسنجی نوع و سایز فایل
   */
  private validateFile(file: BufferedFile) {
    const allowedMimeTypes = [
      'jpeg',
      'png',
      'jpg',
      'webp',
      'heif',
      'mp4',
      'mp3',
      'pdf',
    ];

    const valid = allowedMimeTypes.some((type) =>
      file.mimetype.toLowerCase().includes(type),
    );

    if (!valid) {
      throw new HttpException('Unsupported file type', HttpStatus.BAD_REQUEST);
    }

    const maxSizeMB = 30;
    if (file.size > maxSizeMB * 1024 * 1024) {
      throw new HttpException(
        `File exceeds ${maxSizeMB}MB`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  /**
   * ساخت مسیر در صورت عدم وجود
   */
  private ensureDirectoryExists(folderPath: string) {
    if (!fs.existsSync(folderPath)) {
      try {
        mkdirSync(folderPath, { recursive: true });
        this.logger.log(`Created folder: ${folderPath}`);
      } catch (err) {
        this.logger.error(`Failed to create folder: ${err.message}`);
        throw new HttpException(
          'Folder creation failed',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
  }
}
