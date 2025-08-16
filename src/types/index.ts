export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  channel: Channel;
  views: number;
  timestamp: string;
  duration: string;
  likes: number;
  dislikes: number;
  videoUrl: string;
}

export interface Channel {
  id: string;
  name: string;
  avatar: string;
  subscribers: number;
  verified: boolean;
}

export interface Comment {
  id: string;
  text: string;
  author: Channel;
  timestamp: string;
  likes: number;
  replies: Comment[];
}

export interface Playlist {
  id: string;
  title: string;
  videos: Video[];
  channel: Channel;
}