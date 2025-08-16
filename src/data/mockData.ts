import { Video, Channel, Comment } from '../types'

export const channels: Channel[] = [
  {
    id: '1',
    name: 'TechCrunch',
    avatar: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=40&h=40&fit=crop&crop=face',
    subscribers: 12000000,
    verified: true
  },
  {
    id: '2',
    name: 'Marques Brownlee',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    subscribers: 15000000,
    verified: true
  },
  {
    id: '3',
    name: 'PewDiePie',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    subscribers: 110000000,
    verified: true
  },
  {
    id: '4',
    name: 'MrBeast',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
    subscribers: 150000000,
    verified: true
  }
]

export const videos: Video[] = [
  {
    id: '1',
    title: 'The Future of AI: What to Expect in 2024',
    description: 'In this comprehensive video, we explore the latest developments in artificial intelligence and what we can expect in the coming year.',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=320&h=180&fit=crop',
    channel: channels[0],
    views: 2500000,
    timestamp: '2024-01-15T10:30:00Z',
    duration: '15:30',
    likes: 125000,
    dislikes: 5000,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  },
  {
    id: '2',
    title: 'iPhone 15 Pro Max Review: Is It Worth It?',
    description: 'Detailed review of the latest iPhone 15 Pro Max, covering all features, performance, and whether it\'s worth the upgrade.',
    thumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=320&h=180&fit=crop',
    channel: channels[1],
    views: 1800000,
    timestamp: '2024-01-14T14:20:00Z',
    duration: '22:45',
    likes: 98000,
    dislikes: 3200,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
  },
  {
    id: '3',
    title: 'Minecraft Survival: Building a Mega Base',
    description: 'Join me as I build an incredible mega base in Minecraft survival mode! This is going to be epic!',
    thumbnail: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=320&h=180&fit=crop',
    channel: channels[2],
    views: 3200000,
    timestamp: '2024-01-13T16:45:00Z',
    duration: '45:20',
    likes: 210000,
    dislikes: 8500,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
  },
  {
    id: '4',
    title: 'I Gave Away 100 Cars to Random People!',
    description: 'In this insane video, I gave away 100 cars to random people on the street! You won\'t believe what happened!',
    thumbnail: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=320&h=180&fit=crop',
    channel: channels[3],
    views: 8500000,
    timestamp: '2024-01-12T12:00:00Z',
    duration: '18:15',
    likes: 450000,
    dislikes: 12000,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
  },
  {
    id: '5',
    title: 'React vs Vue vs Angular: Which Should You Learn?',
    description: 'A comprehensive comparison of the three most popular JavaScript frameworks to help you decide which one to learn.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=320&h=180&fit=crop',
    channel: channels[0],
    views: 950000,
    timestamp: '2024-01-11T09:15:00Z',
    duration: '28:30',
    likes: 67000,
    dislikes: 2100,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4'
  },
  {
    id: '6',
    title: 'Samsung Galaxy S24 Ultra Hands-On Review',
    description: 'First impressions and detailed review of the Samsung Galaxy S24 Ultra with all its new features.',
    thumbnail: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=320&h=180&fit=crop',
    channel: channels[1],
    views: 1200000,
    timestamp: '2024-01-10T11:30:00Z',
    duration: '19:45',
    likes: 89000,
    dislikes: 2800,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4'
  }
]

export const comments: Comment[] = [
  {
    id: '1',
    text: 'Great video! The AI developments you covered are really exciting. Can\'t wait to see what\'s next!',
    author: channels[1],
    timestamp: '2024-01-15T11:00:00Z',
    likes: 1250,
    replies: []
  },
  {
    id: '2',
    text: 'This is exactly what I was looking for. Thanks for the detailed breakdown!',
    author: channels[2],
    timestamp: '2024-01-15T10:45:00Z',
    likes: 890,
    replies: [
      {
        id: '2-1',
        text: 'Agreed! Very informative content.',
        author: channels[3],
        timestamp: '2024-01-15T11:15:00Z',
        likes: 234,
        replies: []
      }
    ]
  },
  {
    id: '3',
    text: 'I have a question about the neural networks section. Could you explain more about that?',
    author: channels[0],
    timestamp: '2024-01-15T10:30:00Z',
    likes: 567,
    replies: []
  }
]