export interface NotSocket {
  userId: string;
  message: string;
}

export interface NotificationPayload {
  userId: string;
  title: string;
  body: string;
  icon?: string;
  image?: string;
  data?: any;
}
