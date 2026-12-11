import { HttpException, HttpStatus } from '@nestjs/common';
import { Types } from 'mongoose';

export const errorException = (message: string, statusCode: any) => {
  throw new HttpException(
    {
      message: message,
      description: message,
      statusCode: statusCode,
    },
    statusCode,
  );
};

export const isValidId = (id: string) => {
  if (!Types.ObjectId.isValid(id)) {
    throw new HttpException('شناسه ادمین نامعتبر است', HttpStatus.BAD_REQUEST);
  }
};
