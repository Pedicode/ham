export type TLogin = {
  username: string;
  code: string;
};

export interface Ivertification {
  inputCode: string;
  username: string;
}

export interface IResposeVertitification {
  accessToken: string;
  refreshToken: string;
}
