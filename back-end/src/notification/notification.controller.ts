import { Body, Controller, Post } from '@nestjs/common';
import {
  NotificationService,
  PushSubscriptionWithKeys,
} from './notification.service';

@Controller({ path: 'notification', version: '1' })
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post('subscribe')
  subscribe(
    @Body() body: { userId: string; subscription: PushSubscriptionWithKeys },
  ) {
    body.userId &&
      this.notificationService.addSubscription(body.userId, body.subscription);

    return { success: true };
  }
}
