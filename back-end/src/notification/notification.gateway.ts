import {
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';

@WebSocketGateway({ cors: { origin: '*' } })
export class NotificationGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  constructor(private eventEmitter: EventEmitter2) {}

  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('NotificationGateway');

  afterInit(server: Server) {
    this.logger.log('WebSocket Gateway Initialized');
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    // حذف ذخیره در این مرحله
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    const { headers, address } = client.handshake;
    const dataFiled = {
      ip: address.includes('ffff:')
        ? address.split('ffff:')[1].replace('::', '')
        : address,
      host: headers.host,
      origin: headers.origin,
      clientId: client.id,
      userAgent: headers['user-agent'],
      disconnectedAt: new Date(),
    };
    this.eventEmitter.emit('admin.websoketet.disconnect', dataFiled);
  }

  @SubscribeMessage('register')
  handleRegister(
    @MessageBody() data: { userId: string; token?: string },
    @ConnectedSocket() client: Socket,
  ) {
    if (!client || !data?.userId) {
      this.logger.warn('User ID or client is missing');
      return;
    }

    client.join(data.userId); // join room

    const { headers, address } = client.handshake;
    const dataFiled = {
      uid: data.userId,
      ip: address.includes('ffff:')
        ? address.split('ffff:')[1].replace('::', '')
        : address,
      host: headers.host,
      origin: headers.origin,
      userAgent: headers['user-agent'],
      token: data.token || '',
      clientId: client.id,
      connectedAt: new Date(),
      disconnectedAt: null,
    };

    this.eventEmitter.emit('admin.websoketet.createConnection', dataFiled);
  }

  sendNotificationToUser(userId: string, body: any) {
    this.server.to(userId).emit('notification', { body });
  }

  sendRefreshToUser(userId: string, message: string) {
    this.server.to(userId).emit('refresh', { message });
  }

  @SubscribeMessage('chat:seen')
  async handleChatSeen(
    @MessageBody()
    data: {
      messageId: string;
      chatId: string;
      senderId: string;
      receiverId: string;
    },
    @ConnectedSocket() client: Socket,
  ) {
    this.eventEmitter.emit('seen.chat', data);
  }
  @SubscribeMessage('chat:seen_group')
  async handleChatSeenGroup(
    @MessageBody()
    data: {
      gid: string;
      messageId: string;
      uid: string;
    },
    @ConnectedSocket() client: Socket,
  ) {
    this.eventEmitter.emit('seen_group.chat', data);
  }
}
