import { Injectable } from '@nestjs/common';
import { NotificationGateway } from './notification.gateway';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationPayload, NotSocket } from './entities/notification.entity';
import * as webPush from 'web-push';
import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';
import { Subscription } from 'src/schemas/connection/subscription.schema';

interface SubscriptionData {
  userId: string;
  subscription: PushSubscriptionWithKeys;
}

export interface PushSubscriptionWithKeys {
  endpoint: string;
  expirationTime?: number | null;
  keys: {
    p256dh: string;
    auth: string;
  };
}
// 👇 نمونه ذخیره‌سازی در حافظه
const userSubscriptions: SubscriptionData[] = [];
export type SubscriptionDocument = Subscription & Document;
@Injectable()
export class NotificationService {
  constructor(
    private readonly gateway: NotificationGateway,

    @InjectModel(Subscription.name)
    private readonly model: Model<SubscriptionDocument>,
  ) {
    // مقداردهی اولیه کلیدهای VAPID
    webPush.setVapidDetails(
      'mailto:ped.alikarimi@gmail.com',
      process.env.VAPID_PUBLIC_KEY!,
      process.env.VAPID_PRIVATE_KEY!,
    );
  }

  // 👇 تابع برای ذخیره subscription
  // addUserSubscription(userId: string, subscription: PushSubscription) {
  //   const exists = userSubscriptions.find(
  //     (s) =>
  //       s.userId === userId &&
  //       s.subscription.endpoint === subscription.endpoint,
  //   );
  //   if (!exists) {
  //     userSubscriptions.push({ userId, subscription });
  //     console.log(`📌 Subscription added for user: ${userId}`);
  //   }
  // }
  async addSubscription(
    userId: string,
    subscription: PushSubscriptionWithKeys,
  ) {
    const exists = await this.model.findOne({
      userId,
      endpoint: subscription.endpoint,
    });

    if (!exists) {
      await this.model.create({
        userId,
        endpoint: subscription.endpoint,
        keys: subscription.keys,
      });
    }
  }
  async getSubscriptionsByUser(
    userId: string,
  ): Promise<PushSubscriptionWithKeys[]> {
    return this.model.find({ userId }).lean().exec();
  }
  async removeSubscriptionByEndpoint(endpoint: string) {
    await this.model.deleteOne({ endpoint });
  }

  async refreshUser(userId: string, message: string) {
    this.gateway.sendRefreshToUser(userId, message);
    // await this.sendWebPushToUser(userId, 'تازه‌سازی', message);
  }
  async sendWebPush(payloadData: NotificationPayload) {
    const { userId, title, body, icon, image, data } = payloadData;

    const userSubs = await this.getSubscriptionsByUser(userId);

    const notificationPayload = {
      title: title || 'Notification',
      body: body || '',
      icon: icon || '/icon-192x192.png',
      badge: icon || '/icon-192x192.png',
      image: image || undefined,
      data: {
        url: data?.click_action || '/',
        ...data,
      },
      vibrate: [100, 50, 100],
      requireInteraction: true,
    };

    const payload = JSON.stringify({ notification: notificationPayload });

    for (const sub of userSubs) {
      try {
        await webPush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: sub.keys,
          },
          payload,
        );
      } catch (err: any) {
        // console.error(`❌ WebPush failed for ${userId}:`, err.message);
        if (err.statusCode === 410 || err.statusCode === 404) {
          await this.removeSubscriptionByEndpoint(sub.endpoint);
        }
      }
    }
  }
  async notifyUser(userId: string, message: string) {
    await this.gateway.sendNotificationToUser(userId, message);
  }

  // 👇 ارسال Web Push
  // private async sendWebPush(payloadData: NotificationPayload) {
  //   const { userId, title, body, icon, image, data } = payloadData;
  //   const userSubs = userSubscriptions.filter((s) => s.userId === userId);

  //   const payload = JSON.stringify({
  //     notification: {
  //       title,
  //       body,
  //       icon,
  //       image,
  //       vibrate: [100, 50, 100],
  //       data,
  //     },
  //   });

  //   for (const sub of userSubs) {
  //     try {
  //       await webPush.sendNotification(sub.subscription, payload);
  //       console.log(`📤 WebPush sent to ${userId}`);
  //     } catch (err) {
  //       console.error(`❌ Error sending WebPush to ${userId}:`, err);
  //     }
  //   }
  // }

  @OnEvent('not.message.created')
  async sendRefresh(data: NotSocket, webPush?: NotificationPayload) {
    await this.refreshUser(data.userId.toString().trim(), data.message);
    if (webPush) {
      await this.sendWebPush(webPush);
    }
    return 'send';
  }

  @OnEvent('message.created')
  async sendMessage(data: NotSocket, webPush?: NotificationPayload) {
    await this.notifyUser(data.userId.toString().trim(), data.message);

    if (webPush) {
      await this.sendWebPush(webPush);
    }
    return 'send';
  }
}
