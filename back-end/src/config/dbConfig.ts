import { registerAs } from '@nestjs/config';
import { MongooseModuleOptions } from '@nestjs/mongoose';

export default registerAs(
  'dbConfig',
  (): MongooseModuleOptions => ({
    uri: process.env.MONGO_URI,
  }),
);
