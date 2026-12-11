import { MaxLength } from 'class-validator';

export interface BufferedFile {
  fieldname?: string;
  originalname?: string;
  encoding?: string;
  mimetype?: AppMimeType;
  size: number;
  buffer: Buffer | string;
}
export class BufferedFileDTO {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: AppMimeType;
  size: number;
  buffer: Buffer | string;
  height: number;
  width: number;
}
export interface StoredFile extends HasFile, StoredFileMetadata {}

export interface HasFile {
  file: Buffer | string;
}
export interface StoredFileMetadata {
  id: string;
  name: string;
  encoding: string;
  mimetype: AppMimeType;
  size: number;
  updatedAt: Date;
  fileSrc?: string;
}

export type AppMimeType =
  | 'image/png'
  | 'image/jpeg'
  | 'image/jpg'
  | 'image/webp'
  | 'image/gif'
  | 'video/mp4';
export interface IMediaInfo {
  fieldname: string;
  originalname: string;
  mimetype: AppMimeType;
  size: number;
  path: string;
  height: number;
  width: number;
}
