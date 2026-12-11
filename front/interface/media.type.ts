export interface IMedia {
  type: "desktop" | "desktop" | "tablet";
}

export interface AddMendia {
  name: string;
  type: "image" | "video" | "livePhoto" | "pairedVideo" | undefined;
  uri: string;
}
