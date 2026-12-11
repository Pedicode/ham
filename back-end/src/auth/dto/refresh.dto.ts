import { IsJWT, IsNotEmpty, IsObject, IsString } from 'class-validator';
import mongoose from 'mongoose';

export class IRefreshToken {
  refreshToken: string;
}
