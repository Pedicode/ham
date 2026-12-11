import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { MongoError } from 'mongodb';

@Catch(MongoError)
export class MongoExceptionFilter implements ExceptionFilter {
  catch(exception: MongoError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    // Check for E11000 duplicate key error
    if (exception.code === 11000) {
      const duplicateKey = exception.message.match(/index: (.+?) dup key/);
      const field = duplicateKey
        ? duplicateKey[1].split('_')[0]
        : 'unknown field';

      return response.status(HttpStatus.CONFLICT).json({
        statusCode: HttpStatus.CONFLICT,
        message: `اطلاعات فوق قبلا ثبت شده است. `,
        description: 'Conflict',
        // error: 'Conflict',
        // timestamp: new Date().toISOString(),
        // path: request.url,
      });
    }

    // Handle other MongoDB errors here if needed
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error',
      error: 'MongoDB Error',
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
