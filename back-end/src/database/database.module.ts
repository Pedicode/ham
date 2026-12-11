import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { DatabaseService } from './database.service';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: async (configService: ConfigService) => {
        const dbConfig = configService.get('dbConfig');
        return {
          uri: dbConfig.uri,
        };
      },
      inject: [ConfigService], // Inject the ConfigService to access configuration
    }),
  ],
  providers: [DatabaseService],

  exports: [MongooseModule],
})
export class DatabaseModule {}
