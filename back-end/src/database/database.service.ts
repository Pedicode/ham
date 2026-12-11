import {
  Injectable,
  OnApplicationShutdown,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import mongoose from 'mongoose';

@Injectable()
export class DatabaseService
  implements OnModuleInit, OnModuleDestroy, OnApplicationShutdown
{
  async onModuleDestroy() {
    await mongoose.disconnect(); // Gr
  }
  onModuleInit() {
    mongoose.connection.on('connected', () => {});

    mongoose.connection.on('disconnected', () => {});

    mongoose.connection.on('error', (err) => {});
  }
  async onApplicationShutdown(signal?: string) {
    await mongoose.disconnect();
  }
}
